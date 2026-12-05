"use client";

import { useCallback, useState, useTransition } from "react";
import { SuccessDialog, ErrorDialog, ConfirmDialog, SaveIcon } from "@/components/common/ui";
import { usePurchaseOrderContext } from "./PurchaseOrderContext";
import { usePurchaseOrderForm, useVendorSuggestions } from "./logic";
import PurchaseOrderFormFields from "./PurchaseOrderFormFields";
import { updatePurchaseOrder } from "@/app/actions/purchaseOrder";
import type { PurchaseOrderTypes } from "@/types/purchaseOrderTypes";
import type { VendorSuggestion } from "@/lib/purchaseOrder/purchase-order-service";
import type { Term } from "@/sanity/queries/terms";

interface EditPurchaseOrderFormProps {
  order: PurchaseOrderTypes;
  vendors: VendorSuggestion[];
  onDone: () => void;
  terms?: Term[];
}

export default function EditPurchaseOrderForm({ order, vendors, onDone, terms }: EditPurchaseOrderFormProps) {
  const { setIsEditing, setEditablePurchaseOrder } = usePurchaseOrderContext();
  const [isPending, startTransition] = useTransition();
  const [showSuccess, setShowSuccess] = useState(false);
  const [showConfirmUpdate, setShowConfirmUpdate] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = usePurchaseOrderForm({ initial: order });
  const {
    poNumber,
    vendorName,
    setVendorName,
    setVendorContact,
    setVendorEmail,
    setVendorCompany,
    setVendorTrn,
    setVendorAddress,
    items,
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

  const handleCancel = () => {
    setIsEditing(false);
    setEditablePurchaseOrder(null);
    onDone();
  };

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
    setShowConfirmUpdate(true);
  };

  const handleConfirmUpdate = () => {
    setShowConfirmUpdate(false);
    setErrorMessage(null);
    const payload = buildPayload(order._id);
    startTransition(async () => {
      const res = await updatePurchaseOrder(order._id, payload);
      if (res.success) {
        setShowSuccess(true);
      } else {
        setErrorMessage(res.message ?? "Failed to update purchase order");
      }
    });
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    setIsEditing(false);
    setEditablePurchaseOrder(null);
    onDone();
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
              onClick={handleCancel}
              className="w-full sm:w-auto px-6 py-2 bg-white border border-gray-200 text-dark rounded text-xs font-medium capitalize tracking-wider hover:bg-gray-50 transition-all cursor-pointer inline-flex items-center justify-center"
            >
              Cancel
            </button>
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-white py-2.5 px-5 rounded hover:brightness-110 transition-all duration-150 text-xs font-medium capitalize tracking-wider disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed cursor-pointer shadow-sm"
          >
            <SaveIcon size={16} />
            {isPending ? "Updating..." : "Update Purchase Order"}
          </button>
        </div>
      </form>

      {showConfirmUpdate && (
        <ConfirmDialog
          title="Update Purchase Order"
          message="Save changes to"
          highlightText={`${poNumber}?`}
          confirmText="Update"
          cancelText="Cancel"
          onCancel={() => setShowConfirmUpdate(false)}
          onConfirm={handleConfirmUpdate}
        />
      )}
      {showSuccess && (
        <SuccessDialog
          title="Purchase Order Updated"
          message="Your purchase order has been updated successfully."
          onClose={handleSuccessClose}
        />
      )}
      {errorMessage && <ErrorDialog title="Update Failed" message={errorMessage} onClose={() => setErrorMessage(null)} />}
    </div>
  );
}
