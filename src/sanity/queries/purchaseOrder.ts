import {
  getPurchaseOrders,
  fetchUniqueVendors,
  type GetPurchaseOrdersOptions,
  type VendorSuggestion,
} from "@/lib/purchaseOrder/purchase-order-service";
import type { PurchaseOrderTypes } from "@/types/purchaseOrderTypes";

// <======< Fetch Purchase Orders >======>
export async function fetchPurchaseOrders(options?: GetPurchaseOrdersOptions): Promise<PurchaseOrderTypes[]> {
  return getPurchaseOrders(options);
}

// <======< Fetch Vendors for Auto-Suggestions >======>
export async function fetchVendors(): Promise<VendorSuggestion[]> {
  return fetchUniqueVendors();
}

// <======< Compute Next PO Number >======>
export function computeNextPONumber(orders: PurchaseOrderTypes[]): string {
  if (!orders || orders.length === 0) return "PO-0001";
  const max = Math.max(
    ...orders.map((po) => {
      const num = parseInt((po.poNumber || "0").replace(/[^\d]/g, ""), 10);
      return Number.isNaN(num) ? 0 : num;
    }),
  );
  return `PO-${String(max + 1).padStart(4, "0")}`;
}
