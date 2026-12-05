"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { SuccessDialog, ErrorDialog, SaveIcon } from "@/components/common/ui";
import { useSlipForm } from "./logic";
import SlipFormFields from "./SlipFormFields";
import { createSlip } from "@/app/actions/slip";
import type { SlipType } from "@/types/slipTypes";

interface AddSlipFormProps {
  nextSlipNumber: string;
  allSlips: SlipType[];
}

export default function AddSlipForm({ nextSlipNumber, allSlips }: AddSlipFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showSuccess, setShowSuccess] = useState(false);
  const [createdNumber, setCreatedNumber] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useSlipForm({ nextSlipNumber, allSlips });
  const { resetForm, buildPayload } = form;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const payload = buildPayload();
    startTransition(async () => {
      const res = await createSlip(payload);
      if (res.success) {
        setCreatedNumber(payload.slipNumber);
        setShowSuccess(true);
        resetForm();
        router.refresh();
      } else {
        setErrorMessage(res.message ?? "Failed to save payment slip");
      }
    });
  };

  return (
    <div className="h-full flex flex-col">
      <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col">
        <SlipFormFields form={form} />

        <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button type="button" onClick={() => router.push("/ManageSlips")} className="flex-1 sm:flex-initial px-6 py-2.5 bg-white border border-gray-200 text-[#050403] rounded-lg text-xs font-semibold capitalize tracking-wider hover:bg-gray-50 transition-all cursor-pointer inline-flex items-center justify-center">
              Cancel
            </button>
            <button type="button" onClick={resetForm} className="flex-1 sm:flex-initial px-6 py-2.5 bg-[#F95F07]/10 text-[#F95F07] rounded-lg text-xs font-semibold capitalize tracking-wider hover:bg-[#F95F07]/15 transition-all cursor-pointer inline-flex items-center justify-center">
              Reset
            </button>
          </div>
          <button type="submit" disabled={isPending} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#F95F07] text-white py-2.5 px-5 rounded-lg hover:bg-[#e05506] shadow-[0_4px_14px_rgba(249,95,7,0.22)] transition-all duration-150 text-xs font-semibold capitalize tracking-wider disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none disabled:cursor-not-allowed cursor-pointer">
            <SaveIcon size={16} />
            {isPending ? "Saving..." : "Save Payment Slip"}
          </button>
        </div>
      </form>

      {showSuccess && (
        <SuccessDialog
          title="Payment Slip Created"
          message={`Payment Slip ${createdNumber || ""} has been created successfully.`}
          confirmText="View Slip"
          cancelText="Close"
          onClose={() => {
            setShowSuccess(false);
            setCreatedNumber(null);
          }}
          onView={() => {
            setShowSuccess(false);
            setCreatedNumber(null);
            router.push("/ManageSlips");
          }}
        />
      )}
      {errorMessage && <ErrorDialog title="Save Failed" message={errorMessage} onClose={() => setErrorMessage(null)} />}
    </div>
  );
}
