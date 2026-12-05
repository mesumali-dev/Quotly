"use client";

import { useCallback, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Term } from "@/sanity/queries/terms";
import { deleteTerm } from "@/app/actions/terms";

interface UseTermsListOptions {
  initial: Term[];
}

export function useTermsList({ initial }: UseTermsListOptions) {
  const router = useRouter();
  const [, startTransition] = useTransition();

  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const refresh = useCallback(() => {
    startTransition(() => router.refresh());
  }, [router]);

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
    const term = initial.find((t) => t._id === targetId);

    setShowDeleteDialog(false);
    setSelectedDeleteId(null);
    setActionLoading(true);
    setActionError(null);
    const res = await deleteTerm(targetId);
    setActionLoading(false);
    if (res.success) {
      if (term) {
        setToastMessage(`${term.title} removed`);
        setShowToast(true);
      }
      refresh();
    } else {
      setActionError(res.message ?? "Failed to delete term");
    }
  }, [selectedDeleteId, initial, refresh]);

  return {
    terms: initial,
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
    refresh,
  };
}

export type UseTermsListReturn = ReturnType<typeof useTermsList>;
