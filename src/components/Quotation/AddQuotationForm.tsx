"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { SuccessDialog, ErrorDialog, SaveIcon } from "@/components/common/ui";
import { useQuotationForm, useClientSuggestions } from "./logic";
import QuotationFormFields from "./QuotationFormFields";
import { createQuotation } from "@/app/actions/quotation";
import type { clientsType } from "@/types/clientTypes";
import type { Term } from "@/sanity/queries/terms";

interface AddQuotationFormProps {
  clients: clientsType[];
  nextQuotationNumber: string;
  terms?: Term[];
  defaultTaxPercentage?: number | string;
  defaultVatPercentage?: number | string;
  defaultCurrency?: "AED" | "PKR";
}

export default function AddQuotationForm({ clients, nextQuotationNumber, terms, defaultTaxPercentage, defaultVatPercentage, defaultCurrency }: AddQuotationFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showSuccess, setShowSuccess] = useState(false);
  const [createdNumber, setCreatedNumber] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useQuotationForm({ nextQuotationNumber, defaultTaxPercentage, defaultVatPercentage, defaultCurrency });
  const { setClientName, setClientCompany, setClientContact, setClientAddress, setClientEmail, resetForm, buildPayload } = form;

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const payload = buildPayload();
    startTransition(async () => {
      const res = await createQuotation(payload);
      if (res.success) {
        setCreatedNumber(payload.quotationNumber);
        setShowSuccess(true);
        resetForm();
        router.refresh();
      } else {
        setErrorMessage(res.message ?? "Failed to save quotation");
      }
    });
  };

  return (
    <div className="h-full flex flex-col">
      <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col">
        <QuotationFormFields form={form} filteredSuggestions={filteredSuggestions} onClientNameChange={handleClientNameChange} onSelectSuggestion={selectClient} onClearSuggestions={clearSuggestions} terms={terms} />

        <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button type="button" onClick={() => router.push("/ManageQuotations")} className="flex-1 sm:flex-initial px-6 py-2 bg-white border border-gray-200 text-[#050403] rounded-lg text-xs font-medium capitalize tracking-wider hover:bg-gray-50 transition-all cursor-pointer inline-flex items-center justify-center">
              Cancel
            </button>
            <button type="button" onClick={resetForm} className="flex-1 sm:flex-initial px-6 py-2 bg-[#F95F07]/10 text-[#F95F07] rounded-lg text-xs font-semibold capitalize tracking-wider hover:bg-[#F95F07]/15 transition-all cursor-pointer inline-flex items-center justify-center">
              Reset
            </button>
          </div>
          <button type="submit" disabled={isPending} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#F95F07] text-white py-2.5 px-5 rounded-lg hover:bg-[#e05506] shadow-[0_4px_14px_rgba(249,95,7,0.22)] transition-all duration-150 text-xs font-semibold capitalize tracking-wider disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none disabled:cursor-not-allowed cursor-pointer">
            <SaveIcon size={16} />
            {isPending ? "Saving..." : "Save Quotation"}
          </button>
        </div>
      </form>

      {showSuccess && (
        <SuccessDialog
          title="Quotation Created"
          message={`Quotation ${createdNumber || ""} has been created successfully.`}
          confirmText="View Quotation"
          cancelText="Close"
          onClose={() => {
            setShowSuccess(false);
            setCreatedNumber(null);
          }}
          onView={() => {
            setShowSuccess(false);
            setCreatedNumber(null);
            router.push("/ManageQuotations");
          }}
        />
      )}
      {errorMessage && <ErrorDialog title="Save Failed" message={errorMessage} onClose={() => setErrorMessage(null)} />}
    </div>
  );
}
