"use client";

import { useCallback, useState, useTransition } from "react";
import { SuccessDialog, ErrorDialog, ConfirmDialog, SaveIcon } from "@/components/common/ui";
import { useQuotationContext } from "./QuotationContext";
import { useQuotationForm, useClientSuggestions } from "./logic";
import QuotationFormFields from "./QuotationFormFields";
import { updateQuotation } from "@/app/actions/quotation";
import type { clientsType } from "@/types/clientTypes";
import type { QuotationTypes } from "@/types/quotationTypes";
import type { Term } from "@/sanity/queries/terms";

interface EditQuotationFormProps {
  quotation: QuotationTypes;
  clients: clientsType[];
  onDone: () => void;
  terms?: Term[];
}

export default function EditQuotationForm({ quotation, clients, onDone, terms }: EditQuotationFormProps) {
  const { setIsEditing, setEditableQuotation } = useQuotationContext();
  const [isPending, startTransition] = useTransition();
  const [showSuccess, setShowSuccess] = useState(false);
  const [showConfirmUpdate, setShowConfirmUpdate] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useQuotationForm({ initial: quotation });
  const { setClientName, setClientCompany, setClientContact, setClientAddress, setClientEmail, buildPayload } = form;

  const { filteredSuggestions, filterByName, selectClient, clearSuggestions } = useClientSuggestions({
    clients,
    onSelect: (c) => {
      setClientName(c.clientName);
      setClientCompany(c.clientType);
      setClientContact(c.clientPhone);
      setClientAddress(c.clientAddress);
      setClientEmail(c.clientEmail || "");
    },
  });

  const handleClientNameChange = useCallback(
    (value: string) => {
      setClientName(value);
      filterByName(value);
    },
    [setClientName, filterByName],
  );

  const handleCancel = () => {
    setIsEditing(false);
    setEditableQuotation(null);
    onDone();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmUpdate(true);
  };

  const handleConfirmUpdate = () => {
    setShowConfirmUpdate(false);
    setErrorMessage(null);
    const payload = buildPayload(quotation._id);
    startTransition(async () => {
      const res = await updateQuotation(quotation._id, payload);
      if (res.success) {
        setShowSuccess(true);
      } else {
        setErrorMessage(res.message ?? "Failed to update quotation");
      }
    });
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    setIsEditing(false);
    setEditableQuotation(null);
    onDone();
  };

  return (
    <div className="h-full flex flex-col">
      <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col">
        <QuotationFormFields form={form} filteredSuggestions={filteredSuggestions} onClientNameChange={handleClientNameChange} onSelectSuggestion={selectClient} onClearSuggestions={clearSuggestions} terms={terms} />

        <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button type="button" onClick={handleCancel} className="w-full sm:w-auto px-6 py-2 bg-white border border-gray-200 text-[#050403] rounded-lg text-xs font-medium capitalize tracking-wider hover:bg-gray-50 transition-all cursor-pointer inline-flex items-center justify-center">
              Cancel
            </button>
          </div>
          <button type="submit" disabled={isPending} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#F95F07] text-white py-2.5 px-5 rounded-lg hover:bg-[#e05506] shadow-[0_4px_14px_rgba(249,95,7,0.22)] transition-all duration-150 text-xs font-semibold capitalize tracking-wider disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none disabled:cursor-not-allowed cursor-pointer">
            <SaveIcon size={16} />
            {isPending ? "Saving..." : "Update Quotation"}
          </button>
        </div>
      </form>

      {showConfirmUpdate && (
        <ConfirmDialog
          title="Update Quotation"
          message="Save changes to"
          highlightText={`${quotation.quotationNumber}?`}
          confirmText="Update"
          cancelText="Cancel"
          onCancel={() => setShowConfirmUpdate(false)}
          onConfirm={handleConfirmUpdate}
        />
      )}
      {showSuccess && <SuccessDialog title="Quotation Updated" message="Your quotation has been updated successfully." onClose={handleSuccessClose} />}
      {errorMessage && <ErrorDialog title="Update Failed" message={errorMessage} onClose={() => setErrorMessage(null)} />}
    </div>
  );
}
