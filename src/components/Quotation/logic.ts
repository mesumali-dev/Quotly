"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import type { QuotationTypes } from "@/types/quotationTypes";
import type { clientsType } from "@/types/clientTypes";
import type { QuotationFormItem, QuotationFormTotals, QuotationPayload } from "@/types/quotation";

// <======< Helper Functions >======>
const DEFAULT_ITEMS_PER_PAGE = 10;

function todayISO(): string {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function emptyItem(): QuotationFormItem {
  return { productId: uuidv4(), productName: "", productDescription: "", productRate: "", productQty: "", productAmount: "" };
}

// <======< Custom Hook: useQuotationsList >======>
interface UseQuotationsListOptions {
  initial: QuotationTypes[];
  itemsPerPage?: number;
}

export function useQuotationsList({ initial, itemsPerPage = DEFAULT_ITEMS_PER_PAGE }: UseQuotationsListOptions) {
  const router = useRouter();
  const [, startTransition] = useTransition();

  const [searchQuery, setSearchQueryState] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [fromDate, setFromDateState] = useState("");
  const [toDate, setToDateState] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [apiQuotations, setApiQuotations] = useState<QuotationTypes[] | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const isDebouncing = searchQuery.trim() !== debouncedSearchQuery.trim();
  const quotationsList = apiQuotations ?? initial;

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

  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string | null>(null);

  const [showConvertDialog, setShowConvertDialog] = useState(false);
  const [convertTarget, setConvertTarget] = useState<QuotationTypes | null>(null);

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const fetchFromApi = useCallback(async (fDate?: string, tDate?: string, sQuery?: string) => {
    try {
      setActionLoading(true);
      const queryParams = new URLSearchParams();
      if (fDate) queryParams.set("fromDate", fDate);
      if (tDate) queryParams.set("toDate", tDate);
      if (sQuery && sQuery.trim()) queryParams.set("search", sQuery.trim());

      const res = await fetch(`/api/quotations?${queryParams.toString()}`);
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setApiQuotations(json.data);
      }
    } catch (err) {
      console.error("Error fetching quotations via REST API:", err);
    } finally {
      setActionLoading(false);
    }
  }, []);

  const isFirstRender = useRef(true);

  // Trigger API search when debounced search query or date filters change
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    fetchFromApi(fromDate, toDate, debouncedSearchQuery);
    setCurrentPage(1);
  }, [debouncedSearchQuery, fromDate, toDate, fetchFromApi]);

  const sortedQuotations = useMemo(() => {
    return [...quotationsList]
      .filter((item) => {
        const itemDate = item.issueDate;
        if (fromDate && itemDate && itemDate < fromDate) return false;
        if (toDate && itemDate && itemDate > toDate) return false;

        if (searchQuery.trim()) {
          const q = searchQuery.trim().toLowerCase();
          const qNum = item.quotationNumber ? item.quotationNumber.toLowerCase() : "";
          const clientName = item.client?.name ? item.client.name.toLowerCase() : "";
          const clientCompany = item.client?.company ? item.client.company.toLowerCase() : "";
          const heading = item.quotationHeading ? item.quotationHeading.toLowerCase() : "";
          if (!qNum.includes(q) && !clientName.includes(q) && !clientCompany.includes(q) && !heading.includes(q)) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        const numA = parseInt(a.quotationNumber.replace(/[^\d]/g, ""), 10) || 0;
        const numB = parseInt(b.quotationNumber.replace(/[^\d]/g, ""), 10) || 0;
        return numB - numA;
      });
  }, [quotationsList, fromDate, toDate, searchQuery]);

  const totalEntries = sortedQuotations.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / itemsPerPage));
  const effectivePage = Math.min(currentPage, totalPages);
  const startIndex = (effectivePage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalEntries);
  const paginatedQuotations = sortedQuotations.slice(startIndex, endIndex);

  const refresh = useCallback(() => {
    fetchFromApi(fromDate, toDate, debouncedSearchQuery);
    startTransition(() => router.refresh());
  }, [fetchFromApi, fromDate, toDate, debouncedSearchQuery, router]);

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
    const quotation = sortedQuotations.find((item) => item._id === targetId);

    setShowDeleteDialog(false);
    setSelectedDeleteId(null);
    setActionLoading(true);
    setActionError(null);

    try {
      const res = await fetch(`/api/quotations/${targetId}`, { method: "DELETE" });
      const json = await res.json();
      setActionLoading(false);

      if (json.success) {
        if (quotation) {
          setToastMessage(`${quotation.quotationNumber} removed`);
          setShowToast(true);
        }
        setApiQuotations((prev) => (prev ? prev.filter((item) => item._id !== targetId) : initial.filter((item) => item._id !== targetId)));
        refresh();
      } else {
        setActionError(json.message ?? "Failed to delete");
      }
    } catch {
      setActionLoading(false);
      setActionError("An error occurred while deleting the quotation");
    }
  }, [initial, selectedDeleteId, sortedQuotations, refresh]);

  const convertRequest = useCallback((quotation: QuotationTypes) => {
    setConvertTarget(quotation);
    setShowConvertDialog(true);
  }, []);

  const cancelConvert = useCallback(() => {
    setConvertTarget(null);
    setShowConvertDialog(false);
  }, []);

  const confirmConvert = useCallback(async () => {
    if (!convertTarget) return;
    const targetId = convertTarget._id;
    setShowConvertDialog(false);
    setActionLoading(true);
    setActionError(null);

    try {
      const res = await fetch(`/api/quotations/${targetId}/convert-to-invoice`, { method: "POST" });
      const json = await res.json();
      setActionLoading(false);
      setConvertTarget(null);

      if (json.success) {
        setActionSuccess(json.message ?? "Converted successfully");
        refresh();
      } else {
        setActionError(json.message ?? "Failed to convert");
      }
    } catch {
      setActionLoading(false);
      setActionError("An error occurred while converting quotation");
    }
  }, [convertTarget, refresh]);

  return {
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
    paginatedQuotations,
    actionLoading,
    actionError,
    actionSuccess,
    setActionError,
    setActionSuccess,
    showDeleteDialog,
    selectedDeleteId,
    deleteRequest,
    cancelDelete,
    confirmDelete,
    showConvertDialog,
    convertTarget,
    convertRequest,
    cancelConvert,
    confirmConvert,
    refresh,
    showToast,
    toastMessage,
    setShowToast,
  };
}

export type UseQuotationsListReturn = ReturnType<typeof useQuotationsList>;

// <======< Custom Hook: useQuotationForm >======>
interface UseQuotationFormOptions {
  initial?: QuotationTypes | null;
  nextQuotationNumber?: string;
  defaultTaxPercentage?: string | number;
  defaultVatPercentage?: string | number;
  defaultCurrency?: "AED" | "PKR";
}

export function useQuotationForm({ initial, nextQuotationNumber, defaultTaxPercentage, defaultVatPercentage, defaultCurrency }: UseQuotationFormOptions = {}) {
  const [quotationHeading, setQuotationHeading] = useState(initial?.quotationHeading ?? "");
  const [quotationNumber, setQuotationNumber] = useState(initial?.quotationNumber ?? nextQuotationNumber ?? "QUO-0001");
  const [currency, setCurrency] = useState<"AED" | "PKR">(initial?.currency ?? defaultCurrency ?? "AED");
  const [issueDate, setIssueDate] = useState(initial?.issueDate ?? todayISO());
  const [validTill, setValidTill] = useState(initial?.validTill ?? todayISO());

  const [clientName, setClientName] = useState(initial?.client.name ?? "");
  const [clientCompany, setClientCompany] = useState(initial?.client.company ?? "");
  const [clientContact, setClientContact] = useState(initial?.client.contact ?? "");
  const [clientAddress, setClientAddress] = useState(initial?.client.address ?? "");
  const [clientEmail, setClientEmail] = useState(initial?.client.email ?? "");

  const [quotationConditions, setQuotationConditions] = useState(initial?.quotationConditions ?? "");
  const [isVatApplied, setIsVatApplied] = useState<boolean>(initial ? (initial.vat?.isApplied ?? false) : true);
  const [vatPercentage, setVatPercentage] = useState(
    initial?.vat ? String(initial.vat.percentage) : defaultVatPercentage !== undefined ? String(defaultVatPercentage) : "5"
  );

  const [isTaxApplied, setIsTaxApplied] = useState<boolean>(initial ? (initial.tax?.isApplied ?? false) : false);
  const [taxPercentage, setTaxPercentage] = useState(
    initial ? String(initial.tax.percentage) : defaultTaxPercentage !== undefined ? String(defaultTaxPercentage) : ""
  );

  const [items, setItems] = useState<QuotationFormItem[]>(() => {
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

  const handleItemChange = useCallback((id: string, field: keyof QuotationFormItem, value: string) => {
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

  const totals: QuotationFormTotals = useMemo(() => {
    const subTotal = items.reduce((acc, item) => acc + Number(item.productAmount || 0), 0);
    const vatAmount = isVatApplied && vatPercentage ? (subTotal * Number(vatPercentage)) / 100 : 0;
    const taxAmount = isTaxApplied && taxPercentage ? (subTotal * Number(taxPercentage)) / 100 : 0;
    const grandTotal = +(subTotal + vatAmount + taxAmount).toFixed(2);
    return { subTotal, vatAmount, taxAmount, grandTotal };
  }, [items, isVatApplied, vatPercentage, isTaxApplied, taxPercentage]);

  const resetForm = useCallback(() => {
    setQuotationHeading("");
    setCurrency(defaultCurrency ?? "AED");
    setIssueDate(todayISO());
    setValidTill(todayISO());
    setClientName("");
    setClientCompany("");
    setClientContact("");
    setClientAddress("");
    setClientEmail("");
    setQuotationConditions("");
    setIsVatApplied(true);
    setVatPercentage(defaultVatPercentage !== undefined ? String(defaultVatPercentage) : "5");
    setIsTaxApplied(false);
    setTaxPercentage("");
    setItems([emptyItem()]);
  }, [defaultCurrency, defaultVatPercentage]);

  const buildPayload = useCallback(
    (id?: string): QuotationPayload => ({
      _id: id,
      quotationHeading,
      quotationNumber,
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
      quotationConditions,
      vat: { isApplied: isVatApplied, percentage: vatPercentage, vatAmount: totals.vatAmount || 0 },
      tax: { isApplied: isTaxApplied, percentage: taxPercentage, taxAmount: totals.taxAmount },
      totals: { subTotal: totals.subTotal, vatAmount: totals.vatAmount || 0, taxAmount: totals.taxAmount, grandTotal: totals.grandTotal },
    }),
    [quotationHeading, quotationNumber, currency, issueDate, validTill, clientName, clientCompany, clientContact, clientAddress, clientEmail, items, quotationConditions, isVatApplied, vatPercentage, isTaxApplied, taxPercentage, totals],
  );

  return {
    quotationHeading,
    setQuotationHeading,
    quotationNumber,
    setQuotationNumber,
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
    quotationConditions,
    setQuotationConditions,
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

export type UseQuotationFormReturn = ReturnType<typeof useQuotationForm>;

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
