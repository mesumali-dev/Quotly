"use client";

import { useCallback } from "react";
import { ChevronRightIcon } from "@/components/common/ui/icons";
import { usePurchaseOrderContext } from "./PurchaseOrderContext";
import ManagePurchaseOrder from "./ManagePurchaseOrder";
import EditPurchaseOrderForm from "./EditPurchaseOrderForm";
import type { PurchaseOrderTypes } from "@/types/purchaseOrderTypes";
import type { VendorSuggestion } from "@/lib/purchaseOrder/purchase-order-service";
import type { CompanySettings } from "@/types/settingsTypes";
import type { Term } from "@/sanity/queries/terms";

interface ManagePurchaseOrdersClientProps {
  initialOrders: PurchaseOrderTypes[];
  vendors: VendorSuggestion[];
  companySettings?: CompanySettings;
  terms?: Term[];
}

export default function ManagePurchaseOrdersClient({
  initialOrders,
  vendors,
  companySettings,
  terms,
}: ManagePurchaseOrdersClientProps) {
  const { isEditing, editablePurchaseOrder, setIsEditing, setEditablePurchaseOrder } = usePurchaseOrderContext();

  const handleEditDone = useCallback(() => {
    setIsEditing(false);
    setEditablePurchaseOrder(null);
  }, [setIsEditing, setEditablePurchaseOrder]);

  return (
    <div className="px-4 pt-2.5 pb-4 sm:px-6 sm:pt-4 sm:pb-6 lg:px-8 lg:pt-5 lg:pb-8 space-y-6 lg:space-y-10 min-h-[calc(100vh-56px)] flex flex-col min-w-0">
      {/* <======< Page Breadcrumb Header >======> */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-lg sm:text-[22px] font-bold tracking-wide text-dark capitalize">
            {isEditing ? "Edit Purchase Order" : "Manage Purchase Orders"}
          </h2>
          <div className="flex items-center gap-1.5 text-xs text-muted font-medium">
            <span>Dashboard</span>
            <ChevronRightIcon size={10} className="text-gray-400 shrink-0" />
            <span>Purchase Order</span>
            <ChevronRightIcon size={10} className="text-gray-400 shrink-0" />
            <span className="text-dark font-medium">
              {isEditing ? "Edit Purchase Order" : "Manage Purchase Orders"}
            </span>
          </div>
        </div>
      </div>

      {/* <======< Main Content Area >======> */}
      <div className="flex-1 w-full flex flex-col">
        {isEditing && editablePurchaseOrder ? (
          <EditPurchaseOrderForm
            order={editablePurchaseOrder}
            vendors={vendors}
            onDone={handleEditDone}
            terms={terms}
          />
        ) : (
          <ManagePurchaseOrder
            initialOrders={initialOrders}
            companySettings={companySettings}
          />
        )}
      </div>
    </div>
  );
}
