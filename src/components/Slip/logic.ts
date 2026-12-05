"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import type { SlipPayload } from "@/types/slip";
import type { SlipType } from "@/types/slipTypes";
import { deleteSlip } from "@/app/actions/slip";

// <======< Helper Functions >======>
const DEFAULT_ITEMS_PER_PAGE = 10;

function todayISO(): string {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

/** Sum of `lastReceived` from earlier slips (lower slip number) sharing the same invoice ref, excluding the current slip. */
function previousReceivedFor(slip: { refInvoiceNumber?: string; slipNumber?: string; _id?: string }, allSlips: SlipType[]): number {
  if (!slip || !slip.refInvoiceNumber) return 0;
  const currentNum = parseInt((slip.slipNumber || "0").replace(/[^\d]/g, ""), 10);
  return allSlips
    .filter((s) => s.refInvoiceNumber === slip.refInvoiceNumber && s._id !== slip._id)
    .filter((s) => {
      const sNum = parseInt((s.slipNumber || "0").replace(/[^\d]/g, ""), 10);
      return sNum < currentNum;
    })
    .reduce((sum, s) => sum + (Number(s.lastReceived) || 0), 0);
}

/**
 * Compute the dependent payment fields (lastReceived, totalReceived, pendingAmount)
 * for the auto-calculated options.
 */
function deriveAmounts(option: string, totalRaw: string, prevReceived: number, hasRef: boolean): { lastReceived: string; totalReceived: string; pendingAmount: number | "" } {
  const total = Number(totalRaw) || 0;

  if (option === "Full") {
    if (hasRef) {
      const remaining = Math.max(0, total - prevReceived);
      return { lastReceived: String(remaining), totalReceived: totalRaw, pendingAmount: totalRaw ? 0 : "" };
    }
    return { lastReceived: totalRaw, totalReceived: totalRaw, pendingAmount: totalRaw ? 0 : "" };
  }

  if (option === "Unpaid") {
    if (hasRef) {
      return { lastReceived: "0", totalReceived: String(prevReceived), pendingAmount: totalRaw ? Math.max(0, total - prevReceived) : "" };
    }
    return { lastReceived: "0", totalReceived: "0", pendingAmount: totalRaw ? total : "" };
  }

  // Partial — caller keeps current manual values.
  return { lastReceived: "", totalReceived: "", pendingAmount: "" };
}

// <======< Custom Hook: useSlipsList >======>
interface UseSlipsListOptions {
  initial: SlipType[];
  itemsPerPage?: number;
}

export function useSlipsList({ initial, itemsPerPage = DEFAULT_ITEMS_PER_PAGE }: UseSlipsListOptions) {
  const router = useRouter();
  const [, startTransition] = useTransition();

  const [searchQuery, setSearchQueryState] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [fromDate, setFromDateState] = useState("");
  const [toDate, setToDateState] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [apiSlips, setApiSlips] = useState<SlipType[] | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const isDebouncing = searchQuery.trim() !== debouncedSearchQuery.trim();
  const slipsList = apiSlips ?? initial;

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

      const res = await fetch(`/api/slips?${queryParams.toString()}`);
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setApiSlips(json.data);
      }
    } catch (err) {
      console.error("Error fetching slips via REST API:", err);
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

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const filteredSlips = useMemo(() => {
    return [...slipsList].filter((item) => {
      const itemDate = item.paymentDate;
      if (fromDate && itemDate && itemDate < fromDate) return false;
      if (toDate && itemDate && itemDate > toDate) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const sNum = item.slipNumber ? item.slipNumber.toLowerCase() : "";
        const payer = item.payerName ? item.payerName.toLowerCase() : "";
        const contact = item.payerContact ? item.payerContact.toLowerCase() : "";
        const refInv = item.refInvoiceNumber ? item.refInvoiceNumber.toLowerCase() : "";
        const purpose = item.paymentPurpose ? item.paymentPurpose.toLowerCase() : "";
        if (!sNum.includes(q) && !payer.includes(q) && !contact.includes(q) && !refInv.includes(q) && !purpose.includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [slipsList, fromDate, toDate, searchQuery]);

  const totalEntries = filteredSlips.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / itemsPerPage));
  const effectivePage = Math.min(currentPage, totalPages);
  const startIndex = (effectivePage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalEntries);
  const paginatedSlips = filteredSlips.slice(startIndex, endIndex);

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
    const slip = filteredSlips.find((item) => item._id === targetId);

    setShowDeleteDialog(false);
    setSelectedDeleteId(null);
    setActionLoading(true);
    setActionError(null);
    const res = await deleteSlip(targetId);
    setActionLoading(false);
    if (res.success) {
      if (slip) {
        setToastMessage(`${slip.slipNumber} removed`);
        setShowToast(true);
      }
      refresh();
    } else {
      setActionError(res.message ?? "Failed to delete");
    }
  }, [selectedDeleteId, filteredSlips, refresh]);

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
    paginatedSlips,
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
    showToast,
    toastMessage,
    setShowToast,
    refresh,
  };
}

export type UseSlipsListReturn = ReturnType<typeof useSlipsList>;

// <======< Custom Hook: useSlipForm >======>
interface UseSlipFormOptions {
  initial?: SlipType | null;
  nextSlipNumber?: string;
  allSlips: SlipType[];
}

export function useSlipForm({ initial, nextSlipNumber, allSlips }: UseSlipFormOptions) {
  const initialPrev = initial ? previousReceivedFor(initial, allSlips) : 0;

  const [invoiceId, setInvoiceId] = useState(initial?.invoiceId ?? "");
  const [relatedInvoice, setRelatedInvoice] = useState(initial?.relatedInvoice ?? "");
  const [slipNumber, setSlipNumber] = useState(initial?.slipNumber ?? nextSlipNumber ?? "SLIP-0001");
  const [refInvoiceNumber, setRefInvoiceNumberState] = useState(initial?.refInvoiceNumber ?? "");
  const [paymentDate, setPaymentDate] = useState(initial?.paymentDate ?? todayISO());

  const [payerName, setPayerName] = useState(initial?.payerName ?? "");
  const [payerContact, setPayerContact] = useState(initial?.payerContact ?? "");

  const [paymentMode, setPaymentMode] = useState(initial?.paymentMode ?? "");
  const [paymentPurpose, setPaymentPurpose] = useState(initial?.paymentPurpose ?? "");
  const [paymentOption, setPaymentOptionState] = useState(initial?.paymentOption ?? "Full");

  const [previousReceived, setPreviousReceived] = useState<number>(initialPrev);

  const initTotal = initial?.totalAmount ? String(initial.totalAmount) : "";
  const initLast = initial?.lastReceived ? String(initial.lastReceived) : initial ? "0" : "";
  const initTotalReceived = initial ? String(initialPrev + (Number(initial.lastReceived) || 0)) : "";
  const initPending: number | "" = initial ? (initial.totalAmount ?? 0) - (initialPrev + (Number(initial.lastReceived) || 0)) : "";

  const [totalAmount, setTotalAmount] = useState(initTotal);
  const [totalReceived, setTotalReceivedState] = useState<string>(initTotalReceived);
  const [lastReceived, setLastReceived] = useState(initLast);
  const [pendingAmount, setPendingAmount] = useState<number | "">(initPending);

  const recalcPending = useCallback((totalRaw: string, totalReceivedRaw: string) => {
    if (!totalRaw && !totalReceivedRaw) {
      setPendingAmount("");
      return;
    }
    setPendingAmount((Number(totalRaw) || 0) - (Number(totalReceivedRaw) || 0));
  }, []);

  const handleTotalAmountChange = useCallback(
    (value: string) => {
      setTotalAmount(value);
      if (paymentOption === "Full" || paymentOption === "Unpaid") {
        const d = deriveAmounts(paymentOption, value, previousReceived, Boolean(refInvoiceNumber));
        setLastReceived(d.lastReceived);
        setTotalReceivedState(d.totalReceived);
        setPendingAmount(d.pendingAmount);
      } else {
        recalcPending(value, totalReceived);
      }
    },
    [paymentOption, previousReceived, refInvoiceNumber, totalReceived, recalcPending],
  );

  const handleLastReceivedChange = useCallback(
    (value: string) => {
      setLastReceived(value);
      const next = String(previousReceived + (Number(value) || 0));
      setTotalReceivedState(next);
      recalcPending(totalAmount, next);
    },
    [previousReceived, totalAmount, recalcPending],
  );

  const handleTotalReceivedChange = useCallback(
    (value: string) => {
      setTotalReceivedState(value);
      recalcPending(totalAmount, value);
    },
    [totalAmount, recalcPending],
  );

  const applyDerived = useCallback((option: string, total: string, prev: number, ref: string) => {
    if (option === "Full" || option === "Unpaid") {
      const d = deriveAmounts(option, total, prev, Boolean(ref));
      setLastReceived(d.lastReceived);
      setTotalReceivedState(d.totalReceived);
      setPendingAmount(d.pendingAmount);
    }
  }, []);

  const setPaymentOption = useCallback(
    (value: string) => {
      setPaymentOptionState(value);
      applyDerived(value, totalAmount, previousReceived, refInvoiceNumber);
    },
    [applyDerived, totalAmount, previousReceived, refInvoiceNumber],
  );

  const setRefInvoiceNumber = useCallback(
    (value: string) => {
      setRefInvoiceNumberState(value);
      applyDerived(paymentOption, totalAmount, previousReceived, value);
    },
    [applyDerived, paymentOption, totalAmount, previousReceived],
  );

  const isReceivedReadOnly = paymentOption === "Full" || paymentOption === "Unpaid";

  const resetForm = useCallback(() => {
    setInvoiceId("");
    setRelatedInvoice("");
    setSlipNumber(nextSlipNumber ?? "SLIP-0001");
    setRefInvoiceNumberState("");
    setPaymentDate(todayISO());
    setPayerName("");
    setPayerContact("");
    setPaymentMode("");
    setTotalAmount("");
    setTotalReceivedState("");
    setLastReceived("");
    setPreviousReceived(0);
    setPendingAmount("");
    setPaymentPurpose("");
    setPaymentOptionState("Full");
  }, [nextSlipNumber]);

  const buildPayload = useCallback(
    (id?: string): SlipPayload => ({
      _id: id || uuidv4(),
      invoiceId,
      relatedInvoice,
      slipNumber,
      refInvoiceNumber,
      paymentDate,
      payerName,
      payerContact,
      paymentMode,
      totalAmount: Number(totalAmount) || 0,
      totalReceived: Number(totalReceived) || 0,
      lastReceived: Number(lastReceived) || 0,
      pendingAmount: Number(pendingAmount) || 0,
      paymentPurpose,
      paymentOption,
    }),
    [invoiceId, relatedInvoice, slipNumber, refInvoiceNumber, paymentDate, payerName, payerContact, paymentMode, totalAmount, totalReceived, lastReceived, pendingAmount, paymentPurpose, paymentOption],
  );

  return {
    slipNumber,
    setSlipNumber,
    refInvoiceNumber,
    setRefInvoiceNumber,
    paymentDate,
    setPaymentDate,
    payerName,
    setPayerName,
    payerContact,
    setPayerContact,
    paymentMode,
    setPaymentMode,
    paymentPurpose,
    setPaymentPurpose,
    paymentOption,
    setPaymentOption,
    totalAmount,
    totalReceived,
    lastReceived,
    pendingAmount,
    handleTotalAmountChange,
    handleLastReceivedChange,
    handleTotalReceivedChange,
    isReceivedReadOnly,
    resetForm,
    buildPayload,
  };
}

export type UseSlipFormReturn = ReturnType<typeof useSlipForm>;
