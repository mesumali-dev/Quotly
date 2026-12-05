"use client";

import { useCallback, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { SuccessDialog, ErrorDialog, SaveIcon } from "@/components/common/ui";
import { usePurchaseOrderForm, useVendorSuggestions } from "./logic";
import PurchaseOrderFormFields from "./PurchaseOrderFormFields";
import { createPurchaseOrder } from "@/app/actions/purchaseOrder";
import type { VendorSuggestion } from "@/lib/purchaseOrder/purchase-order-service";
import type { Term } from "@/sanity/queries/terms";

interface AddPurchaseOrderFormProps {
  vendors: VendorSuggestion[];
  nextPONumber: string;
  terms?: Term[];
  defaultVatPercentage?: string | number;
  defaultCurrency?: "AED" | "PKR";
}

export default function AddPurchaseOrderForm({
  vendors,
  nextPONumber,
  terms,
  defaultVatPercentage,
  defaultCurrency,
}: AddPurchaseOrderFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showSuccess, setShowSuccess] = useState(false);
  const [createdNumber, setCreatedNumber] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = usePurchaseOrderForm({ nextPONumber, defaultVatPercentage, defaultCurrency });
  const {
    vendorName,
    setVendorName,
    setVendorContact,
    setVendorEmail,
    setVendorCompany,
    setVendorTrn,
    setVendorAddress,
    items,
    resetForm,
    buildPayload,
  } = form;

  const { filteredSuggestions, filterByName, selectVendor, clearSuggestions } = useVendorSuggestions({
    vendors,
    onSelect: (v) => {
      setVendorName(v.name);
      if (v.contact) setVendorContact(v.contact);
      if (v.email) setVendorEmail(v.email);
      if (v.company) setVendorCompany(v.company);
      if (v.trn) setVendorTrn(v.trn);
      if (v.address) setVendorAddress(v.address);
    },
  });

  const handleVendorNameChange = useCallback(
    (value: string) => {
      setVendorName(value);
      filterByName(value);
    },
    [setVendorName, filterByName],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vendorName.trim()) {
      setErrorMessage("Please enter a vendor name.");
      return;
    }
    const hasValidItem = items.some((it) => it.productName.trim() && Number(it.productRate) > 0);
    if (!hasValidItem) {
      setErrorMessage("Please add at least one item with a name and rate.");
      return;
    }

    setErrorMessage(null);
    const payload = buildPayload();
    startTransition(async () => {
      const res = await createPurchaseOrder(payload);
      if (res.success) {
        setCreatedNumber(payload.poNumber);
        setShowSuccess(true);
        resetForm();
        router.refresh();
      } else {
        setErrorMessage(res.message ?? "Failed to save purchase order");
      }
    });
  };

  return (
    <div className="h-full flex flex-col">
      <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col">
        <PurchaseOrderFormFields
          form={form}
          filteredSuggestions={filteredSuggestions}
          onVendorNameChange={handleVendorNameChange}
          onSelectSuggestion={selectVendor}
          onClearSuggestions={clearSuggestions}
          terms={terms}
        />

        {/* Action Box */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-5 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => router.push("/ManagePurchaseOrders")}
              className="flex-1 sm:flex-initial px-6 py-2 bg-white border border-gray-200 text-dark rounded text-xs font-medium capitalize tracking-wider hover:bg-gray-50 transition-all cursor-pointer inline-flex items-center justify-center"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="flex-1 sm:flex-initial px-6 py-2 bg-primary/10 text-primary rounded text-xs font-medium capitalize tracking-wider hover:bg-primary/20 transition-all cursor-pointer inline-flex items-center justify-center"
            >
              Reset
            </button>
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-white py-2.5 px-5 rounded hover:brightness-110 transition-all duration-150 text-xs font-medium capitalize tracking-wider disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed cursor-pointer shadow-sm"
          >
            <SaveIcon size={16} />
            {isPending ? "Saving..." : "Save Purchase Order"}
          </button>
        </div>
      </form>

      {showSuccess && (
        <SuccessDialog
          title="Purchase Order Saved"
          message={`Purchase order ${createdNumber ?? ""} has been created successfully.`}
          confirmText="View POs"
          cancelText="Create Another"
          onClose={() => setShowSuccess(false)}
          onView={() => {
            setShowSuccess(false);
            router.push("/ManagePurchaseOrders");
          }}
        />
      )}
      {errorMessage && <ErrorDialog title="Save Failed" message={errorMessage} onClose={() => setErrorMessage(null)} />}
    </div>
  );
}
