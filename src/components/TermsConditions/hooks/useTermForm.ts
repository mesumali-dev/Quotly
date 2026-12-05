"use client";

import { useCallback, useState } from "react";
import type { TermPayload } from "@/types/terms";
import type { Term } from "@/sanity/queries/terms";

interface UseTermFormOptions {
  /** Default order to assign to a brand-new term (typically `terms.length + 1`). */
  defaultOrder?: number;
}

export function useTermForm({ defaultOrder = 1 }: UseTermFormOptions = {}) {
  // ===== Form state =====
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [order, setOrder] = useState<number>(defaultOrder);

  const isEditing = editingId !== null;

  /** Load an existing term into the form. Pure setState — no effect. */
  const beginEdit = useCallback((term: Term) => {
    setEditingId(term._id);
    setTitle(term.title ?? "");
    setContent(term.content ?? "");
    setOrder(term.order ?? 0);
  }, []);

  /** Reset to a blank "add new" state, using the next available default order. */
  const resetForm = useCallback(
    (nextDefaultOrder?: number) => {
      setEditingId(null);
      setTitle("");
      setContent("");
      setOrder(nextDefaultOrder ?? defaultOrder);
    },
    [defaultOrder],
  );

  const isValid = title.trim().length > 0 && content.trim().length > 0;

  const buildPayload = useCallback(
    (): TermPayload => ({
      title,
      content,
      order: Number(order) || 0,
    }),
    [title, content, order],
  );

  return {
    editingId,
    isEditing,
    title,
    setTitle,
    content,
    setContent,
    order,
    setOrder,
    isValid,
    beginEdit,
    resetForm,
    buildPayload,
  };
}

export type UseTermFormReturn = ReturnType<typeof useTermForm>;
