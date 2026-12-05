"use client";

import { useState, useTransition } from "react";
import { SuccessDialog, ErrorDialog, ConfirmDialog, SaveIcon } from "@/components/common/ui";
import { useClientsContext } from "./ClientsContext";
import { useClientForm } from "./logic";
import ClientFormFields from "./ClientFormFields";
import { updateClient } from "@/app/actions/client";
import type { clientsType } from "@/types/clientTypes";

interface EditClientFormProps {
  client: clientsType;
  onDone: () => void;
}

export default function EditClientForm({ client, onDone }: EditClientFormProps) {
  const { setIsEditing, setEditableClient } = useClientsContext();
  const [isPending, startTransition] = useTransition();
  const [showSuccess, setShowSuccess] = useState(false);
  const [showConfirmUpdate, setShowConfirmUpdate] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useClientForm({ initial: client });
  const { clientName, isValid, buildPayload } = form;

  const handleCancel = () => {
    setIsEditing(false);
    setEditableClient(null);
    onDone();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) {
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 2000);
      return;
    }
    setShowConfirmUpdate(true);
  };

  const handleConfirmUpdate = () => {
    setShowConfirmUpdate(false);
    setErrorMessage(null);
    const payload = buildPayload();
    startTransition(async () => {
      const res = await updateClient(client._id, payload);
      if (res.success) {
        setShowSuccess(true);
      } else {
        setErrorMessage(res.message ?? "Failed to update client");
      }
    });
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    setIsEditing(false);
    setEditableClient(null);
    onDone();
  };

  return (
    <div className="h-full flex flex-col">
      <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col">
        <ClientFormFields form={form} />

        {/* Action Box */}
        <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button type="button" onClick={handleCancel} className="w-full sm:w-auto px-6 py-2.5 bg-white border border-gray-200 text-[#050403] rounded-lg text-xs font-semibold capitalize tracking-wider hover:bg-gray-50 transition-all cursor-pointer inline-flex items-center justify-center">
              Cancel
            </button>
          </div>
          <button type="submit" disabled={isPending} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#F95F07] text-white py-2.5 px-5 rounded-lg hover:bg-[#e05506] shadow-[0_4px_14px_rgba(249,95,7,0.22)] transition-all duration-150 text-xs font-semibold capitalize tracking-wider disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none disabled:cursor-not-allowed cursor-pointer">
            <SaveIcon size={16} />
            {isPending ? "Updating..." : "Update Client"}
          </button>
        </div>
      </form>

      {showConfirmUpdate && (
        <ConfirmDialog
          title="Update Client"
          message="Save changes to"
          highlightText={`${clientName}?`}
          confirmText="Update"
          cancelText="Cancel"
          onCancel={() => setShowConfirmUpdate(false)}
          onConfirm={handleConfirmUpdate}
        />
      )}
      {showSuccess && <SuccessDialog title="Client Updated" message="Your client has been updated successfully." onClose={handleSuccessClose} />}
      {errorMessage && <ErrorDialog title="Update Failed" message={errorMessage} onClose={() => setErrorMessage(null)} />}
      {showWarning && (
        <div className="px-4 py-3">
          <p className="text-sm text-amber-800 bg-amber-100 border border-amber-200 px-4 py-2 rounded-lg">Client name is required. Please fill it in.</p>
        </div>
      )}
    </div>
  );
}
