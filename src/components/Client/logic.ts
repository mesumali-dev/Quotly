"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { clientsType } from "@/types/clientTypes";
import { deleteClient } from "@/app/actions/client";

// <======< Custom Hook: useClientsList >======>
interface UseClientsListOptions {
  initial: clientsType[];
}

export function useClientsList({ initial }: UseClientsListOptions) {
  const router = useRouter();
  const [, startTransition] = useTransition();

  const [searchQuery, setSearchQueryState] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");

  const [apiClients, setApiClients] = useState<clientsType[] | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const isDebouncing = searchQuery.trim() !== debouncedSearchQuery.trim();
  const clientsList = apiClients ?? initial;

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

  const fetchFromApi = useCallback(async (sQuery?: string) => {
    try {
      setActionLoading(true);
      const queryParams = new URLSearchParams();
      if (sQuery && sQuery.trim()) queryParams.set("search", sQuery.trim());

      const res = await fetch(`/api/clients?${queryParams.toString()}`);
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setApiClients(json.data);
      }
    } catch (err) {
      console.error("Error fetching clients via REST API:", err);
    } finally {
      setActionLoading(false);
    }
  }, []);

  const isFirstRender = useRef(true);

  // Trigger API fetch when search query changes
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    fetchFromApi(debouncedSearchQuery);
  }, [debouncedSearchQuery, fetchFromApi]);

  const filteredClients = useMemo(() => {
    return [...clientsList].filter((item) => {
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const name = item.clientName ? item.clientName.toLowerCase() : "";
        const cType = item.clientType ? item.clientType.toLowerCase() : "";
        const phone = item.clientPhone ? item.clientPhone.toLowerCase() : "";
        const address = item.clientAddress ? item.clientAddress.toLowerCase() : "";
        const email = item.clientEmail ? item.clientEmail.toLowerCase() : "";
        if (!name.includes(q) && !cType.includes(q) && !phone.includes(q) && !address.includes(q) && !email.includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [clientsList, searchQuery]);

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const [isExpandedAddress, setExpandedAddresses] = useState<Record<string, boolean>>({});
  const toggleReadMore = useCallback((id: string) => {
    setExpandedAddresses((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const refresh = useCallback(() => {
    fetchFromApi(debouncedSearchQuery);
    startTransition(() => router.refresh());
  }, [fetchFromApi, debouncedSearchQuery, router]);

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
    const client = filteredClients.find((item) => item._id === targetId);

    setShowDeleteDialog(false);
    setSelectedDeleteId(null);
    setActionLoading(true);
    setActionError(null);
    const res = await deleteClient(targetId);
    setActionLoading(false);
    if (res.success) {
      if (client) {
        setToastMessage(`${client.clientName} removed`);
        setShowToast(true);
      }
      setApiClients((prev) => (prev ? prev.filter((item) => item._id !== targetId) : initial.filter((item) => item._id !== targetId)));
      refresh();
    } else {
      setActionError(res.message ?? "Failed to delete");
    }
  }, [selectedDeleteId, filteredClients, initial, refresh]);

  return {
    searchQuery,
    setSearchQuery,
    isDebouncing,
    clients: filteredClients,
    actionLoading,
    actionError,
    setActionError,
    showDeleteDialog,
    selectedDeleteId,
    deleteRequest,
    cancelDelete,
    confirmDelete,
    showToast,
    toastMessage,
    setShowToast,
    isExpandedAddress,
    toggleReadMore,
    refresh,
  };
}

export type UseClientsListReturn = ReturnType<typeof useClientsList>;

// <======< Custom Hook: useClientForm >======>
interface UseClientFormOptions {
  initial?: clientsType | null;
}

export function useClientForm({ initial }: UseClientFormOptions = {}) {
  const [clientName, setClientName] = useState(initial?.clientName ?? "");
  const [clientAddress, setClientAddress] = useState(initial?.clientAddress ?? "");
  const [clientPhone, setClientPhone] = useState(initial?.clientPhone ?? "");
  const [clientEmail, setClientEmail] = useState(initial?.clientEmail ?? "");

  const initialType = initial?.clientType ?? "Self";
  const isKnownType = ["Self", "Organization", "Company"].includes(initialType);

  const [clientType, setClientType] = useState(isKnownType ? initialType : "custom");
  const [customClientType, setCustomClientType] = useState(isKnownType ? "" : initialType);

  const effectiveType = clientType === "custom" ? customClientType.trim() : clientType;
  const isValid = Boolean(clientName.trim() && effectiveType);

  const resetForm = useCallback(() => {
    setClientName("");
    setClientAddress("");
    setClientPhone("");
    setClientEmail("");
    setClientType("Self");
    setCustomClientType("");
  }, []);

  const buildPayload = useCallback(
    (): Omit<clientsType, "_id"> => ({
      clientName: clientName.trim(),
      clientAddress: clientAddress.trim(),
      clientPhone: clientPhone.trim(),
      clientEmail: clientEmail.trim() || undefined,
      clientType: clientType === "custom" ? customClientType.trim() : clientType,
    }),
    [clientName, clientAddress, clientPhone, clientEmail, clientType, customClientType],
  );

  return {
    clientName,
    setClientName,
    clientAddress,
    setClientAddress,
    clientPhone,
    setClientPhone,
    clientEmail,
    setClientEmail,
    clientType,
    setClientType,
    customClientType,
    setCustomClientType,
    isValid,
    resetForm,
    buildPayload,
  };
}

export type UseClientFormReturn = ReturnType<typeof useClientForm>;
