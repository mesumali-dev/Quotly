"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import type { InvoiceFormItem, InvoiceFormTotals, InvoicePayload } from "@/types/invoice";
import type { InvoiceTypes } from "@/types/invoiceTypes";
import type { clientsType } from "@/types/clientTypes";
import { deleteInvoice } from "@/app/actions/invoice";

// <======< Helper Functions >======>
const DEFAULT_ITEMS_PER_PAGE = 10;
const CONVERT_TO_SLIP_URL = "/api/invoice/convert-to-slip/";

function todayISO(): string {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function emptyItem(): InvoiceFormItem {
  return { productId: uuidv4(), productName: "", productDescription: "", productRate: "", productQty: "", productAmount: "" };
}

type SlipRecord = Record<string, unknown>;

// <======< Custom Hook: useInvoicesList >======>
interface UseInvoicesListOptions {
  initial: InvoiceTypes[];
  slips: SlipRecord[];
  itemsPerPage?: number;
}

export function useInvoicesList({ initial, slips, itemsPerPage = DEFAULT_ITEMS_PER_PAGE }: UseInvoicesListOptions) {
  const router = useRouter();
  const [, startTransition] = useTransition();

  const [searchQuery, setSearchQueryState] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [fromDate, setFromDateState] = useState("");
  const [toDate, setToDateState] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [apiInvoices, setApiInvoices] = useState<InvoiceTypes[] | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const isDebouncing = searchQuery.trim() !== debouncedSearchQuery.trim();
  const invoicesList = apiInvoices ?? initial;

  // Debounce search query changes by 1 second (1000ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 1000);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const setSearchQuery = useCallback((value: string) => {
    setSearchQueryState(value);
  }, []);

  const setFromDate = useCallback((value: string) => {
    setFromDateState(value);
    setCurrentPage(1);
  }, []);
  const setToDate = useCallback((value: string) => {
    setToDateState(value);
    setCurrentPage(1);
  }, []);

  const fetchFromApi = useCallback(async (fDate?: string, tDate?: string, sQuery?: string) => {
    try {
      setActionLoading(true);
      const queryParams = new URLSearchParams();
      if (fDate) queryParams.set("fromDate", fDate);
      if (tDate) queryParams.set("toDate", tDate);
      if (sQuery && sQuery.trim()) queryParams.set("search", sQuery.trim());

      const res = await fetch(`/api/invoices?${queryParams.toString()}`);
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setApiInvoices(json.data);
      }
    } catch (err) {
      console.error("Error fetching invoices via REST API:", err);
    } finally {
      setActionLoading(false);
    }
  }, []);

  const isFirstRender = useRef(true);

  // Trigger API fetch when search query or date filters change
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    fetchFromApi(fromDate, toDate, debouncedSearchQuery);
    setCurrentPage(1);
  }, [debouncedSearchQuery, fromDate, toDate, fetchFromApi]);

  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [actionSuccessTitle, setActionSuccessTitle] = useState<string>("Action Completed");

  // ===== Delete dialog + toast =====
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // ===== Convert dialog + payment fields =====
  const [showConvertDialog, setShowConvertDialog] = useState(false);
  const [convertTarget, setConvertTarget] = useState<InvoiceTypes | null>(null);
  const [receivedAmount, setReceivedAmount] = useState("");
  const [paymentMode, setPaymentMode] = useState("Cash");
  const [convertPaymentDate, setConvertPaymentDate] = useState<string>(todayISO());

  // ===== Standalone payment dialog =====
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [paymentInvoice, setPaymentInvoice] = useState<InvoiceTypes | null>(null);
  const [paymentPending, setPaymentPending] = useState(0);
  const [paymentLoading, setPaymentLoading] = useState(false);

  const sortedInvoices = useMemo(() => {
    return [...invoicesList]
      .filter((item) => {
        const itemDate = item.issueDate;
        if (fromDate && itemDate && itemDate < fromDate) return false;
        if (toDate && itemDate && itemDate > toDate) return false;

        if (searchQuery.trim()) {
          const q = searchQuery.trim().toLowerCase();
          const invNum = item.invoiceNumber ? item.invoiceNumber.toLowerCase() : "";
          const clientName = item.client?.name ? item.client.name.toLowerCase() : "";
          const clientCompany = item.client?.company ? item.client.company.toLowerCase() : "";
          const heading = item.invoiceHeading ? item.invoiceHeading.toLowerCase() : "";
          if (!invNum.includes(q) && !clientName.includes(q) && !clientCompany.includes(q) && !heading.includes(q)) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        const numA = parseInt((a.invoiceNumber || "0").replace(/[^\d]/g, ""), 10) || 0;
        const numB = parseInt((b.invoiceNumber || "0").replace(/[^\d]/g, ""), 10) || 0;
        return numB - numA;
      });
  }, [invoicesList, fromDate, toDate, searchQuery]);

  const totalEntries = sortedInvoices.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / itemsPerPage));
  // Clamp current page against totalPages so a stale value never indexes past the end.
  const effectivePage = Math.min(currentPage, totalPages);
  const startIndex = (effectivePage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalEntries);
  const paginatedInvoices = sortedInvoices.slice(startIndex, endIndex);

  const refresh = useCallback(() => {
    fetchFromApi(fromDate, toDate, debouncedSearchQuery);
    startTransition(() => router.refresh());
  }, [fetchFromApi, fromDate, toDate, debouncedSearchQuery, router]);

  /** Outstanding balance for an invoice = grandTotal − sum of slip receipts. */
  const getOutstanding = useCallback(
    (invoice: InvoiceTypes): number => {
      const related = slips.filter((s) => s.invoiceId === invoice._id || s.refInvoiceNumber === invoice.invoiceNumber);
      const paid = related.reduce((sum, s) => sum + (Number(s.lastReceived) || 0), 0);
      return Math.max(0, (invoice.totals?.grandTotal || 0) - paid);
    },
    [slips],
  );

  // ===== Delete =====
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
    const invoice = sortedInvoices.find((item) => item._id === targetId);

    setShowDeleteDialog(false);
    setSelectedDeleteId(null);
    setActionLoading(true);
    setActionError(null);
    const res = await deleteInvoice(targetId);
    setActionLoading(false);
    if (res.success) {
      if (invoice) {
        setToastMessage(`${invoice.invoiceNumber} removed`);
        setShowToast(true);
      }
      refresh();
    } else {
      setActionError(res.message ?? "Failed to delete");
    }
  }, [selectedDeleteId, sortedInvoices, refresh]);

  // ===== Convert to slip =====
  const convertRequest = useCallback((invoice: InvoiceTypes) => {
    setConvertTarget(invoice);
    setShowConvertDialog(true);
    setConvertPaymentDate(todayISO());
  }, []);
  const cancelConvert = useCallback(() => {
    setConvertTarget(null);
    setShowConvertDialog(false);
    setReceivedAmount("");
    setPaymentMode("Cash");
    setConvertPaymentDate(todayISO());
  }, []);
  const confirmConvert = useCallback(async () => {
    if (!convertTarget) return;
    const target = convertTarget;
    setShowConvertDialog(false);
    setConvertTarget(null);
    setActionLoading(true);
    setActionError(null);
    try {
      const res = await fetch(CONVERT_TO_SLIP_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invoiceId: target._id,
          receivedAmount: Number(receivedAmount) || 0,
          paymentMode,
          paymentDate: convertPaymentDate || todayISO(),
        }),
      });
      const data = await res.json();
      setReceivedAmount("");
      setPaymentMode("Cash");
      setConvertPaymentDate(todayISO());
      if (data.success) {
        setActionSuccessTitle("Invoice Converted");
        setActionSuccess(data.message || "Invoice has been successfully converted to slip.");
        refresh();
      } else {
        setActionError(data.message || "Failed to convert invoice.");
      }
    } catch (error) {
      console.error("Error converting invoice:", error);
      setActionError("An unexpected error occurred while converting the invoice.");
    } finally {
      setActionLoading(false);
    }
  }, [convertTarget, receivedAmount, paymentMode, convertPaymentDate, refresh]);

  // ===== Standalone payment (record transaction) =====
  const openPaymentDialog = useCallback((invoice: InvoiceTypes, outstanding: number) => {
    setPaymentInvoice(invoice);
    setPaymentPending(outstanding);
    setShowPaymentDialog(true);
  }, []);
  const cancelPaymentDialog = useCallback(() => {
    setShowPaymentDialog(false);
    setPaymentInvoice(null);
  }, []);
  const recordTransaction = useCallback(
    async (amount: number, mode: string) => {
      if (!paymentInvoice) return;
      const invoice = paymentInvoice;
      setPaymentLoading(true);
      try {
        const res = await fetch(CONVERT_TO_SLIP_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ invoiceId: invoice._id, receivedAmount: amount, paymentMode: mode }),
        });
        const data = await res.json();
        setShowPaymentDialog(false);
        setPaymentInvoice(null);
        if (data.success) {
          setActionSuccessTitle("Transaction Recorded");
          setActionSuccess(data.message || "A new transaction slip has been successfully recorded.");
          refresh();
        } else {
          setActionError(data.message || "Failed to record transaction.");
        }
      } catch (error) {
        console.error("Error creating transaction:", error);
        setShowPaymentDialog(false);
        setActionError("An unexpected error occurred while recording the transaction.");
      } finally {
        setPaymentLoading(false);
      }
    },
    [paymentInvoice, refresh],
  );

  return {
    // filter + pagination
    searchQuery,
    setSearchQuery,
    isDebouncing,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    currentPage: effectivePage,
    setCurrentPage,
    totalEntries,
    totalPages,
    startIndex,
    endIndex,
    paginatedInvoices,
    // action status
    actionLoading,
    actionError,
    actionSuccess,
    actionSuccessTitle,
    setActionError,
    setActionSuccess,
    // delete
    showDeleteDialog,
    selectedDeleteId,
    deleteRequest,
    cancelDelete,
    confirmDelete,
    showToast,
    toastMessage,
    setShowToast,
    // convert
    showConvertDialog,
    convertTarget,
    convertRequest,
    cancelConvert,
    confirmConvert,
    receivedAmount,
    setReceivedAmount,
    paymentMode,
    setPaymentMode,
    convertPaymentDate,
    setConvertPaymentDate,
    getOutstanding,
    // payment dialog
    showPaymentDialog,
    paymentInvoice,
    paymentPending,
    paymentLoading,
    openPaymentDialog,
    cancelPaymentDialog,
    recordTransaction,
    // misc
    refresh,
  };
}

export type UseInvoicesListReturn = ReturnType<typeof useInvoicesList>;

// <======< Custom Hook: useInvoiceForm >======>
interface UseInvoiceFormOptions {
  initial?: InvoiceTypes | null;
  nextInvoiceNumber?: string;
  defaultTaxPercentage?: string | number;
  defaultVatPercentage?: string | number;
  defaultCurrency?: "AED" | "PKR";
}

export function useInvoiceForm({ initial, nextInvoiceNumber, defaultTaxPercentage, defaultVatPercentage, defaultCurrency }: UseInvoiceFormOptions = {}) {
  const [invoiceHeading, setInvoiceHeading] = useState(initial?.invoiceHeading ?? "");
  const [invoiceNumber, setInvoiceNumber] = useState(initial?.invoiceNumber ?? nextInvoiceNumber ?? "INV-0001");
  const [currency, setCurrency] = useState<"AED" | "PKR">(initial?.currency ?? defaultCurrency ?? "PKR");
  const [issueDate, setIssueDate] = useState(initial?.issueDate ?? todayISO());
  const [validTill, setValidTill] = useState(initial?.validTill ?? todayISO());

  const [clientName, setClientName] = useState(initial?.client.name ?? "");
  const [clientCompany, setClientCompany] = useState(initial?.client.company ?? "");
  const [clientContact, setClientContact] = useState(initial?.client.contact ?? "");
  const [clientAddress, setClientAddress] = useState(initial?.client.address ?? "");
  const [clientEmail, setClientEmail] = useState(initial?.client.email ?? "");

  const [invoiceConditions, setInvoiceConditions] = useState(initial?.invoiceConditions ?? "");
  const [isVatApplied, setIsVatApplied] = useState<boolean>(initial ? (initial.vat?.isApplied ?? false) : true);
  const [vatPercentage, setVatPercentage] = useState(
    initial?.vat ? String(initial.vat.percentage) : defaultVatPercentage !== undefined ? String(defaultVatPercentage) : "5"
  );

  const [isTaxApplied, setIsTaxApplied] = useState<boolean>(initial ? (initial.tax?.isApplied ?? false) : false);
  const [taxPercentage, setTaxPercentage] = useState(
    initial ? String(initial.tax.percentage) : defaultTaxPercentage !== undefined ? String(defaultTaxPercentage) : ""
  );

  const [items, setItems] = useState<InvoiceFormItem[]>(() => {
    if (initial) {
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

  const handleItemChange = useCallback((id: string, field: keyof InvoiceFormItem, value: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.productId !== id) return item;
        const updated = { ...item, [field]: value };
        const rate = Number(updated.productRate) || 0;
        const qty = Number(updated.productQty) || 0;
        updated.productAmount = (rate * qty).toFixed();
        return updated;
      }),
    );
  }, []);

  const totals: InvoiceFormTotals = useMemo(() => {
    const subTotal = items.reduce((acc, item) => acc + Number(item.productAmount || 0), 0);
    const vatAmount = isVatApplied && vatPercentage ? (subTotal * Number(vatPercentage)) / 100 : 0;
    const taxAmount = isTaxApplied && taxPercentage ? (subTotal * Number(taxPercentage)) / 100 : 0;
    const grandTotal = +(subTotal + vatAmount + taxAmount).toFixed(2);
    return { subTotal, vatAmount, taxAmount, grandTotal };
  }, [items, isVatApplied, vatPercentage, isTaxApplied, taxPercentage]);

  const resetForm = useCallback(() => {
    setInvoiceHeading("");
    setCurrency(defaultCurrency ?? "PKR");
    setIssueDate(todayISO());
    setValidTill(todayISO());
    setClientName("");
    setClientCompany("");
    setClientContact("");
    setClientAddress("");
    setClientEmail("");
    setInvoiceConditions("");
    setIsVatApplied(true);
    setVatPercentage(defaultVatPercentage !== undefined ? String(defaultVatPercentage) : "5");
    setIsTaxApplied(false);
    setTaxPercentage("");
    setItems([emptyItem()]);
  }, [defaultCurrency, defaultVatPercentage]);

  const buildPayload = useCallback(
    (id?: string): InvoicePayload => ({
      _id: id,
      invoiceHeading,
      invoiceNumber,
      currency,
      issueDate,
      validTill,
      client: {
        name: clientName,
        company: clientCompany,
        contact: clientContact,
        address: clientAddress,
        email: clientEmail ? clientEmail.trim() : undefined,
      },
      items: items.map((item) => ({
        _key: item.productId,
        itemName: item.productName,
        itemDescription: item.productDescription ? item.productDescription.trim() : undefined,
        itemRate: Number(item.productRate),
        itemQty: Number(item.productQty),
        itemAmount: Number(item.productAmount),
      })),
      invoiceConditions,
      vat: { isApplied: isVatApplied, percentage: vatPercentage, vatAmount: totals.vatAmount || 0 },
      tax: { isApplied: isTaxApplied, percentage: taxPercentage, taxAmount: totals.taxAmount },
      totals: { subTotal: totals.subTotal, vatAmount: totals.vatAmount || 0, taxAmount: totals.taxAmount, grandTotal: totals.grandTotal },
    }),
    [invoiceHeading, invoiceNumber, currency, issueDate, validTill, clientName, clientCompany, clientContact, clientAddress, clientEmail, items, invoiceConditions, isVatApplied, vatPercentage, isTaxApplied, taxPercentage, totals],
  );

  return {
    invoiceHeading,
    setInvoiceHeading,
    invoiceNumber,
    setInvoiceNumber,
    currency,
    setCurrency,
    issueDate,
    setIssueDate,
    validTill,
    setValidTill,
    clientName,
    setClientName,
    clientCompany,
    setClientCompany,
    clientContact,
    setClientContact,
    clientAddress,
    setClientAddress,
    clientEmail,
    setClientEmail,
    invoiceConditions,
    setInvoiceConditions,
    isVatApplied,
    setIsVatApplied,
    vatPercentage,
    setVatPercentage,
    isTaxApplied,
    setIsTaxApplied,
    taxPercentage,
    setTaxPercentage,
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

export type UseInvoiceFormReturn = ReturnType<typeof useInvoiceForm>;

// <======< Custom Hook: useClientSuggestions >======>
interface UseClientSuggestionsOptions {
  clients: clientsType[];
  onSelect?: (client: clientsType) => void;
}

export function useClientSuggestions({ clients, onSelect }: UseClientSuggestionsOptions) {
  const [filteredSuggestions, setFilteredSuggestions] = useState<clientsType[]>([]);

  const filterByName = useCallback(
    (value: string) => {
      const trimmed = value.trim();
      if (!trimmed) {
        setFilteredSuggestions([]);
        return;
      }
      const lower = trimmed.toLowerCase();
      setFilteredSuggestions(clients.filter((c) => c.clientName.toLowerCase().includes(lower)));
    },
    [clients],
  );

  const selectClient = useCallback(
    (client: clientsType) => {
      setFilteredSuggestions([]);
      onSelect?.(client);
    },
    [onSelect],
  );

  const clearSuggestions = useCallback(() => setFilteredSuggestions([]), []);

  return { filteredSuggestions, filterByName, selectClient, clearSuggestions };
}
