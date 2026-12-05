"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { PurchaseOrderStatus, PurchaseOrderTypes } from "@/types/purchaseOrderTypes";
import type { PurchaseOrderFormItem, PurchaseOrderFormTotals, PurchaseOrderPayload } from "@/types/purchaseOrder";
import type { VendorSuggestion } from "@/lib/purchaseOrder/purchase-order-service";
import { deletePurchaseOrder, updatePOStatus } from "@/app/actions/purchaseOrder";

function todayISO(): string {
  return new Date().toISOString().split("T")[0];
}

function emptyItem(): PurchaseOrderFormItem {
  return {
    productId: crypto.randomUUID(),
    productName: "",
    productDescription: "",
    productRate: "",
    productQty: "1",
    productAmount: "",
  };
}

// <======< Custom Hook: usePurchaseOrdersList >======>
interface UsePurchaseOrdersListOptions {
  initial: PurchaseOrderTypes[];
  itemsPerPage?: number;
}

export function usePurchaseOrdersList({ initial, itemsPerPage = 10 }: UsePurchaseOrdersListOptions) {
  const router = useRouter();
  const [, startTransition] = useTransition();

  const [searchQuery, setSearchQueryState] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const [apiOrders, setApiOrders] = useState<PurchaseOrderTypes[] | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const isDebouncing = searchQuery.trim() !== debouncedSearchQuery.trim();
  const ordersList = apiOrders ?? initial;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 1000);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const setSearchQuery = useCallback((value: string) => {
    setSearchQueryState(value);
  }, []);

  const fetchFromApi = useCallback(
    async (sQuery?: string, from?: string, to?: string, status?: string) => {
      try {
        setActionLoading(true);
        const queryParams = new URLSearchParams();
        if (sQuery && sQuery.trim()) queryParams.set("search", sQuery.trim());
        if (from) queryParams.set("fromDate", from);
        if (to) queryParams.set("toDate", to);
        if (status && status !== "all") queryParams.set("status", status);

        const res = await fetch(`/api/purchase-orders?${queryParams.toString()}`);
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setApiOrders(json.data);
        }
      } catch (err) {
        console.error("Error fetching purchase orders:", err);
      } finally {
        setActionLoading(false);
      }
    },
    [],
  );

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    fetchFromApi(debouncedSearchQuery, fromDate, toDate, statusFilter);
  }, [debouncedSearchQuery, fromDate, toDate, statusFilter, fetchFromApi]);

  const filteredOrders = useMemo(() => {
    return [...ordersList].filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }
      if (fromDate && item.issueDate && item.issueDate < fromDate) {
        return false;
      }
      if (toDate && item.issueDate && item.issueDate > toDate) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const poNum = item.poNumber?.toLowerCase() ?? "";
        const vName = item.vendor?.name?.toLowerCase() ?? "";
        const vComp = item.vendor?.company?.toLowerCase() ?? "";
        const heading = item.poHeading?.toLowerCase() ?? "";
        const vTrn = item.vendor?.trn?.toLowerCase() ?? "";
        if (!poNum.includes(q) && !vName.includes(q) && !vComp.includes(q) && !heading.includes(q) && !vTrn.includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [ordersList, searchQuery, fromDate, toDate, statusFilter]);

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage) || 1;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, fromDate, toDate, statusFilter]);

  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredOrders.slice(start, start + itemsPerPage);
  }, [filteredOrders, currentPage, itemsPerPage]);

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const refresh = useCallback(() => {
    fetchFromApi(debouncedSearchQuery, fromDate, toDate, statusFilter);
    startTransition(() => router.refresh());
  }, [fetchFromApi, debouncedSearchQuery, fromDate, toDate, statusFilter, router]);

  const deleteRequest = useCallback((id: string) => {
    setSelectedDeleteId(id);
    setShowDeleteDialog(true);
  }, []);

  const cancelDelete = useCallback(() => {
    setSelectedDeleteId(null);
    setShowDeleteDialog(false);
  }, []);

  const confirmDelete = useCallback(async () => {
    if (!selectedDeleteId) return;
    const targetId = selectedDeleteId;
    const order = filteredOrders.find((it) => it._id === targetId);

    setShowDeleteDialog(false);
    setSelectedDeleteId(null);
    setActionLoading(true);
    setActionError(null);
    const res = await deletePurchaseOrder(targetId);
    setActionLoading(false);
    if (res.success) {
      if (order) {
        setToastMessage(`${order.poNumber} removed`);
        setShowToast(true);
      }
      refresh();
    } else {
      setActionError(res.message ?? "Failed to delete");
    }
  }, [selectedDeleteId, filteredOrders, refresh]);

  const handleStatusChange = useCallback(
    async (id: string, newStatus: PurchaseOrderStatus) => {
      setActionLoading(true);
      const res = await updatePOStatus(id, newStatus);
      setActionLoading(false);
      if (res.success) {
        setToastMessage(`Status updated to ${newStatus}`);
        setShowToast(true);
        refresh();
      } else {
        setActionError(res.message ?? "Failed to update status");
      }
    },
    [refresh],
  );

  return {
    searchQuery,
    setSearchQuery,
    debouncedSearchQuery,
    isDebouncing,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    statusFilter,
    setStatusFilter,
    orders: paginatedOrders,
    totalCount: filteredOrders.length,
    currentPage,
    setCurrentPage,
    totalPages,
    startIndex: (currentPage - 1) * itemsPerPage,
    actionLoading,
    actionError,
    setActionError,
    showDeleteDialog,
    deleteRequest,
    cancelDelete,
    confirmDelete,
    handleStatusChange,
    showToast,
    toastMessage,
    setShowToast,
    refresh,
  };
}

export type UsePurchaseOrdersListReturn = ReturnType<typeof usePurchaseOrdersList>;

// <======< Custom Hook: usePurchaseOrderForm >======>
interface UsePurchaseOrderFormOptions {
  initial?: PurchaseOrderTypes | null;
  nextPONumber?: string;
  defaultVatPercentage?: string | number;
  defaultCurrency?: "AED" | "PKR";
}

export function usePurchaseOrderForm({ initial, nextPONumber, defaultVatPercentage, defaultCurrency }: UsePurchaseOrderFormOptions = {}) {
  const [poHeading, setPoHeading] = useState(initial?.poHeading ?? "Purchase Order");
  const [poNumber, setPoNumber] = useState(initial?.poNumber ?? nextPONumber ?? "PO-0001");
  const [currency, setCurrency] = useState<"AED" | "PKR">(initial?.currency ?? defaultCurrency ?? "AED");
  const [status, setStatus] = useState<PurchaseOrderStatus>(initial?.status ?? "Pending");
  const [issueDate, setIssueDate] = useState(initial?.issueDate ?? todayISO());
  const [deliveryDate, setDeliveryDate] = useState(initial?.deliveryDate ?? "");

  const [vendorName, setVendorName] = useState(initial?.vendor.name ?? "");
  const [vendorContact, setVendorContact] = useState(initial?.vendor.contact ?? "");
  const [vendorEmail, setVendorEmail] = useState(initial?.vendor.email ?? "");
  const [vendorCompany, setVendorCompany] = useState(initial?.vendor.company ?? "");
  const [vendorTrn, setVendorTrn] = useState(initial?.vendor.trn ?? "");
  const [vendorAddress, setVendorAddress] = useState(initial?.vendor.address ?? "");

  const [poConditions, setPoConditions] = useState(initial?.poConditions ?? "");
  const [isVatApplied, setIsVatApplied] = useState<boolean>(initial ? (initial.vat?.isApplied ?? false) : true);
  const [vatPercentage, setVatPercentage] = useState(
    initial?.vat ? String(initial.vat.percentage) : defaultVatPercentage !== undefined ? String(defaultVatPercentage) : "5",
  );

  const [items, setItems] = useState<PurchaseOrderFormItem[]>(() => {
    if (initial && initial.items.length > 0) {
      return initial.items.map((it) => ({
        productId: it._key,
        productName: it.itemName,
        productDescription: it.itemDescription ?? "",
        productRate: String(it.itemRate),
        productQty: String(it.itemQty),
        productAmount: String(it.itemAmount),
      }));
    }
    return [emptyItem()];
  });

  const handleAddItem = useCallback(() => {
    setItems((prev) => [...prev, emptyItem()]);
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== id));
  }, []);

  const handleItemChange = useCallback((id: string, field: keyof PurchaseOrderFormItem, value: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.productId !== id) return item;
        const updated = { ...item, [field]: value };
        const rate = Number(updated.productRate) || 0;
        const qty = Number(updated.productQty) || 0;
        updated.productAmount = (rate * qty).toFixed(2);
        return updated;
      }),
    );
  }, []);

  const totals: PurchaseOrderFormTotals = useMemo(() => {
    const subTotal = items.reduce((acc, item) => acc + Number(item.productAmount || 0), 0);
    const vatAmount = isVatApplied && vatPercentage ? (subTotal * Number(vatPercentage)) / 100 : 0;
    const grandTotal = +(subTotal + vatAmount).toFixed(2);
    return { subTotal, vatAmount, grandTotal };
  }, [items, isVatApplied, vatPercentage]);

  const resetForm = useCallback(() => {
    setPoHeading("Purchase Order");
    setCurrency(defaultCurrency ?? "AED");
    setStatus("Pending");
    setIssueDate(todayISO());
    setDeliveryDate("");
    setVendorName("");
    setVendorContact("");
    setVendorEmail("");
    setVendorCompany("");
    setVendorTrn("");
    setVendorAddress("");
    setPoConditions("");
    setIsVatApplied(true);
    setVatPercentage(defaultVatPercentage !== undefined ? String(defaultVatPercentage) : "5");
    setItems([emptyItem()]);
  }, [defaultCurrency, defaultVatPercentage]);

  const buildPayload = useCallback(
    (id?: string): PurchaseOrderPayload => ({
      _id: id,
      poHeading,
      poNumber,
      currency,
      status,
      issueDate,
      deliveryDate: deliveryDate ? deliveryDate : undefined,
      vendor: {
        name: vendorName.trim(),
        contact: vendorContact.trim() || undefined,
        email: vendorEmail.trim() || undefined,
        company: vendorCompany.trim() || undefined,
        trn: vendorTrn.trim() || undefined,
        address: vendorAddress.trim() || undefined,
      },
      items: items.map((item) => ({
        _key: item.productId,
        itemName: item.productName,
        itemDescription: item.productDescription ? item.productDescription.trim() : undefined,
        itemRate: Number(item.productRate) || 0,
        itemQty: Number(item.productQty) || 0,
        itemAmount: Number(item.productAmount) || 0,
      })),
      poConditions,
      vat: { isApplied: isVatApplied, percentage: vatPercentage, vatAmount: totals.vatAmount || 0 },
      totals: { subTotal: totals.subTotal, vatAmount: totals.vatAmount || 0, grandTotal: totals.grandTotal },
    }),
    [
      poHeading,
      poNumber,
      currency,
      status,
      issueDate,
      deliveryDate,
      vendorName,
      vendorContact,
      vendorEmail,
      vendorCompany,
      vendorTrn,
      vendorAddress,
      items,
      poConditions,
      isVatApplied,
      vatPercentage,
      totals,
    ],
  );

  return {
    poHeading,
    setPoHeading,
    poNumber,
    setPoNumber,
    currency,
    setCurrency,
    status,
    setStatus,
    issueDate,
    setIssueDate,
    deliveryDate,
    setDeliveryDate,
    vendorName,
    setVendorName,
    vendorContact,
    setVendorContact,
    vendorEmail,
    setVendorEmail,
    vendorCompany,
    setVendorCompany,
    vendorTrn,
    setVendorTrn,
    vendorAddress,
    setVendorAddress,
    poConditions,
    setPoConditions,
    isVatApplied,
    setIsVatApplied,
    vatPercentage,
    setVatPercentage,
    items,
    setItems,
    totals,
    handleAddItem,
    handleRemoveItem,
    handleItemChange,
    resetForm,
    buildPayload,
  };
}

export type UsePurchaseOrderFormReturn = ReturnType<typeof usePurchaseOrderForm>;

// <======< Custom Hook: useVendorSuggestions >======>
interface UseVendorSuggestionsOptions {
  vendors: VendorSuggestion[];
  onSelect: (vendor: VendorSuggestion) => void;
}

export function useVendorSuggestions({ vendors, onSelect }: UseVendorSuggestionsOptions) {
  const [filteredSuggestions, setFilteredSuggestions] = useState<VendorSuggestion[]>([]);

  const filterByName = useCallback(
    (name: string) => {
      const q = name.trim().toLowerCase();
      if (!q) {
        setFilteredSuggestions([]);
        return;
      }
      const matches = vendors.filter((v) => v.name?.toLowerCase().includes(q) || v.company?.toLowerCase().includes(q));
      setFilteredSuggestions(matches);
    },
    [vendors],
  );

  const selectVendor = useCallback(
    (vendor: VendorSuggestion) => {
      onSelect(vendor);
      setFilteredSuggestions([]);
    },
    [onSelect],
  );

  const clearSuggestions = useCallback(() => {
    setFilteredSuggestions([]);
  }, []);

  return {
    filteredSuggestions,
    filterByName,
    selectVendor,
    clearSuggestions,
  };
}
