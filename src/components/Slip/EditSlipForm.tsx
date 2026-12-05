"use client";

import { useState, useTransition } from "react";
import { SuccessDialog, ErrorDialog, ConfirmDialog, SaveIcon } from "@/components/common/ui";
import { useSlipContext } from "./SlipContext";
import { useSlipForm } from "./logic";
import SlipFormFields from "./SlipFormFields";
import { updateSlip } from "@/app/actions/slip";
import type { SlipType } from "@/types/slipTypes";

interface EditSlipFormProps {
  slip: SlipType;
  allSlips: SlipType[];
  onDone: () => void;
}

export default function EditSlipForm({ slip, allSlips, onDone }: EditSlipFormProps) {
  const { setIsEditing, setEditableSlip } = useSlipContext();
  const [isPending, startTransition] = useTransition();
  const [showSuccess, setShowSuccess] = useState(false);
  const [showConfirmUpdate, setShowConfirmUpdate] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useSlipForm({ initial: slip, allSlips });
  const { buildPayload } = form;

  const handleCancel = () => {
    setIsEditing(false);
    setEditableSlip(null);
    onDone();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmUpdate(true);
  };

  const handleConfirmUpdate = () => {
    setShowConfirmUpdate(false);
    setErrorMessage(null);
    const payload = buildPayload(slip._id);
    startTransition(async () => {
      const res = await updateSlip(slip._id, payload);
      if (res.success) {
        setShowSuccess(true);
      } else {
        setErrorMessage(res.message ?? "Failed to update slip");
      }
    });
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    setIsEditing(false);
    setEditableSlip(null);
    onDone();
  };

  return (
    <div className="h-full flex flex-col">
      <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col">
        <SlipFormFields form={form} />

        <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button type="button" onClick={handleCancel} className="w-full sm:w-auto px-6 py-2.5 bg-white border border-gray-200 text-[#050403] rounded-lg text-xs font-semibold capitalize tracking-wider hover:bg-gray-50 transition-all cursor-pointer inline-flex items-center justify-center">
              Cancel
            </button>
          </div>
          <button type="submit" disabled={isPending} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#F95F07] text-white py-2.5 px-5 rounded-lg hover:bg-[#e05506] shadow-[0_4px_14px_rgba(249,95,7,0.22)] transition-all duration-150 text-xs font-semibold capitalize tracking-wider disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none disabled:cursor-not-allowed cursor-pointer">
            <SaveIcon size={16} />
            {isPending ? "Saving..." : "Update Slip"}
          </button>
        </div>
      </form>

      {showConfirmUpdate && (
        <ConfirmDialog
          title="Update Payment Slip"
          message="Save changes to"
          highlightText={`${slip.slipNumber}?`}
          confirmText="Update"
          cancelText="Cancel"
          onCancel={() => setShowConfirmUpdate(false)}
          onConfirm={handleConfirmUpdate}
        />
      )}
      {showSuccess && <SuccessDialog title="Slip Updated" message="Your payment slip has been updated successfully." onClose={handleSuccessClose} />}
      {errorMessage && <ErrorDialog title="Update Failed" message={errorMessage} onClose={() => setErrorMessage(null)} />}
    </div>
  );
}
