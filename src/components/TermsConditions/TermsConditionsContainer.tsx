"use client";

import { useCallback, useState, useTransition } from "react";
import { ConfirmDialog, DeleteDialog, ErrorDialog, Loader, SuccessDialog, Toast } from "@/components/common/ui";
import { useTermForm } from "./hooks/useTermForm";
import { useTermsList } from "./hooks/useTermsList";
import TermFormCard from "./TermFormCard";
import TermsListCard from "./TermsListCard";
import { createTerm, updateTerm } from "@/app/actions/terms";
import type { Term } from "@/sanity/queries/terms";

interface TermsConditionsContainerProps {
  initialTerms: Term[];
}

export default function TermsConditionsContainer({ initialTerms }: TermsConditionsContainerProps) {
  const [isPending, startTransition] = useTransition();

  const form = useTermForm({ defaultOrder: initialTerms.length + 1 });
  const list = useTermsList({ initial: initialTerms });

  const { isEditing, editingId, isValid, resetForm, buildPayload, beginEdit } = form;
  const { refresh } = list;

  // ===== Save flow state =====
  const [showConfirmUpdate, setShowConfirmUpdate] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [showWarning, setShowWarning] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const runSave = useCallback(() => {
    setErrorMessage(null);
    const payload = buildPayload();
    const wasEditing = isEditing;
    const targetId = editingId;

    startTransition(async () => {
      const res = wasEditing && targetId ? await updateTerm(targetId, payload) : await createTerm(payload);
      if (res.success) {
        setSuccessMessage(wasEditing ? "Term updated successfully" : "Term added successfully");
        setShowSuccess(true);
        // Reset to "add new" with the next order based on the previous list length;
        // refresh() repopulates initialTerms, and the next render's defaultOrder updates accordingly.
        resetForm(initialTerms.length + (wasEditing ? 1 : 2));
        refresh();
      } else {
        setErrorMessage(res.message ?? "Failed to save term");
      }
    });
  }, [buildPayload, editingId, isEditing, initialTerms.length, refresh, resetForm]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) {
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 2000);
      return;
    }
    if (isEditing) {
      setShowConfirmUpdate(true);
    } else {
      runSave();
    }
  };

  const handleEdit = useCallback(
    (term: Term) => {
      beginEdit(term);
      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [beginEdit],
  );

  const handleCancel = useCallback(() => {
    resetForm(initialTerms.length + 1);
  }, [resetForm, initialTerms.length]);

  return (
    <div className="w-full flex flex-col gap-6 lg:gap-10">
      {list.actionLoading && <Loader />}

      {/* Soft inline warning — surfaced via the existing dialog stack below */}
      {showWarning && (
        <div className="fixed top-20 right-6 z-50 px-4 py-3 bg-amber-100 border border-amber-200 rounded-lg shadow-lg animate-in fade-in slide-in-from-right-4 duration-300">
          <p className="text-xs font-semibold text-amber-800">Please fill in both title and content.</p>
        </div>
      )}

      <TermFormCard form={form} isPending={isPending} onSubmit={handleSubmit} onCancel={handleCancel} />

      <TermsListCard terms={list.terms} onEdit={handleEdit} onDelete={list.deleteRequest} />

      <style jsx>{`
        :global(.term-content h3) {
          font-size: 0.95rem;
          font-weight: 700;
          margin-top: 0.6rem;
          margin-bottom: 0.2rem;
          color: #1c1c1c;
        }
        :global(.term-content p) {
          margin-bottom: 0.35rem;
          font-size: 0.8rem;
          line-height: 1.45;
        }
        :global(.term-content ul) {
          list-style-type: disc !important;
          padding-left: 1.1rem !important;
          margin: 0.35rem 0 !important;
          display: block !important;
        }
        :global(.term-content ol) {
          list-style-type: decimal !important;
          padding-left: 1.1rem !important;
          margin: 0.35rem 0 !important;
          display: block !important;
        }
        :global(.term-content li) {
          display: list-item !important;
          margin-bottom: 0.1rem !important;
          font-size: 0.8rem;
        }
        :global(.term-content a) {
          color: var(--color-primary);
          text-decoration: underline;
        }
        :global(.term-content hr) {
          margin: 0.75rem 0;
          border: 0;
          border-top: 1px solid #e5e7eb;
        }
      `}</style>

      {/* Dialogs */}
      {showConfirmUpdate && (
        <ConfirmDialog
          title="Update Terms & Conditions"
          message="Save changes to"
          highlightText={`${form.title}?`}
          confirmText="Update"
          cancelText="Cancel"
          onCancel={() => setShowConfirmUpdate(false)}
          onConfirm={() => {
            setShowConfirmUpdate(false);
            runSave();
          }}
        />
      )}
      {list.showDeleteDialog && (() => {
        const selectedTerm = list.terms.find((t) => t._id === list.selectedDeleteId);
        return (
          <DeleteDialog
            onCancel={list.cancelDelete}
            onConfirm={list.confirmDelete}
            title="Delete Term"
            message="Are you sure you want to delete"
            highlightText={selectedTerm ? `${selectedTerm.title}?` : "this term?"}
            subMessage="This action cannot be undone."
          />
        );
      })()}
      {showSuccess && <SuccessDialog title="Saved" message={successMessage} onClose={() => setShowSuccess(false)} />}
      {errorMessage && <ErrorDialog title="Save Failed" message={errorMessage} onClose={() => setErrorMessage(null)} />}
      {list.actionError && <ErrorDialog title="Action Failed" message={list.actionError} onClose={() => list.setActionError(null)} />}
      <Toast show={list.showToast} title="Term Deleted" message={list.toastMessage} onClose={() => list.setShowToast(false)} />
    </div>
  );
}
