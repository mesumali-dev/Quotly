"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { SuccessDialog, ErrorDialog, SaveIcon } from "@/components/common/ui";
import { useClientForm } from "./logic";
import ClientFormFields from "./ClientFormFields";
import { createClient } from "@/app/actions/client";

export default function AddClientForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showSuccess, setShowSuccess] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useClientForm();
  const { isValid, resetForm, buildPayload } = form;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValid) {
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 2000);
      return;
    }

    setErrorMessage(null);
    const payload = buildPayload();
    startTransition(async () => {
      const res = await createClient(payload);
      if (res.success) {
        setShowSuccess(true);
        resetForm();
        router.refresh();
      } else {
        setErrorMessage(res.message ?? "Failed to save client");
      }
    });
  };

  return (
    <div className="h-full flex flex-col">
      <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col">
        <ClientFormFields form={form} />

        {/* Action Box */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-5 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button type="button" onClick={() => router.push("/ManageClients")} className="flex-1 sm:flex-initial px-6 py-2 bg-white border border-gray-200 text-dark rounded text-xs font-medium capitalize tracking-wider hover:bg-gray-50 transition-all cursor-pointer inline-flex items-center justify-center">
              Cancel
            </button>
            <button type="button" onClick={resetForm} className="flex-1 sm:flex-initial px-6 py-2 bg-primary/10 text-primary rounded text-xs font-medium capitalize tracking-wider hover:bg-primary/20 transition-all cursor-pointer inline-flex items-center justify-center">
              Reset
            </button>
          </div>
          <button type="submit" disabled={isPending} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-white py-2.5 px-5 rounded hover:brightness-110 transition-all duration-150 text-xs font-medium capitalize tracking-wider disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed cursor-pointer shadow-sm">
            <SaveIcon size={16} />
            {isPending ? "Saving..." : "Save Client"}
          </button>
        </div>
      </form>

      {showSuccess && (
        <SuccessDialog
          title="Client Saved"
          message="Your client has been saved successfully."
          confirmText="View Clients"
          cancelText="Close"
          onClose={() => setShowSuccess(false)}
          onView={() => {
            setShowSuccess(false);
            router.push("/ManageClients");
          }}
        />
      )}
      {errorMessage && <ErrorDialog title="Save Failed" message={errorMessage} onClose={() => setErrorMessage(null)} />}
      {showWarning && (
        <div className="px-4 py-3">
          <p className="text-sm text-amber-800 bg-amber-100 border border-amber-200 px-4 py-2 rounded-lg">Client name is required. Please fill it in.</p>
        </div>
      )}
    </div>
  );
}
