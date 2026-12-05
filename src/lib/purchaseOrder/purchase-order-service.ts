import { v4 as uuidv4 } from "uuid";
import { sanityClient } from "@/sanity/lib/sanityClient";
import type { PurchaseOrderStatus, PurchaseOrderTypes } from "@/types/purchaseOrderTypes";
import type { PurchaseOrderPayload, PurchaseOrderActionResult } from "@/types/purchaseOrder";

// <======< Types & Interfaces >======>
export interface GetPurchaseOrdersOptions {
  limit?: number;
  fromDate?: string;
  toDate?: string;
  search?: string;
  status?: PurchaseOrderStatus;
}

export interface VendorSuggestion {
  name: string;
  contact?: string;
  email?: string;
  company?: string;
  trn?: string;
  address?: string;
}

// <======< Helper Building Functions >======>
function buildItems(items: PurchaseOrderPayload["items"]) {
  return (items || []).map((it) => ({
    _key: it._key || uuidv4(),
    _type: "purchaseOrderItem" as const,
    itemName: it.itemName,
    ...(it.itemDescription ? { itemDescription: it.itemDescription } : {}),
    itemRate: it.itemRate,
    itemQty: it.itemQty,
    itemAmount: it.itemAmount,
  }));
}

function buildVendor(vendor: PurchaseOrderPayload["vendor"]) {
  return {
    _type: "vendor" as const,
    name: vendor.name,
    ...(vendor.company?.trim() ? { company: vendor.company.trim() } : {}),
    ...(vendor.contact?.trim() ? { contact: vendor.contact.trim() } : {}),
    ...(vendor.email?.trim() ? { email: vendor.email.trim() } : {}),
    ...(vendor.trn?.trim() ? { trn: vendor.trn.trim() } : {}),
    ...(vendor.address?.trim() ? { address: vendor.address.trim() } : {}),
  };
}

function buildVat(payload: PurchaseOrderPayload) {
  if (!payload.vat) {
    return {
      isApplied: false,
      percentage: "",
      vatAmount: 0,
    };
  }
  const vatAmount = payload.vat.isApplied && payload.vat.percentage ? (Number(payload.totals.subTotal) * Number(payload.vat.percentage)) / 100 : 0;
  return { isApplied: !!payload.vat.isApplied, percentage: payload.vat.percentage, vatAmount };
}

// <======< Purchase Order Service Functions >======>
export async function getPurchaseOrders(options: GetPurchaseOrdersOptions = {}): Promise<PurchaseOrderTypes[]> {
  const { limit, fromDate, toDate, search, status } = options;

  let query = `*[_type == "addPurchaseOrder"]`;

  const filters: string[] = [];
  const params: Record<string, unknown> = {};

  if (fromDate) {
    filters.push(`issueDate >= $fromDate`);
    params.fromDate = fromDate;
  }
  if (toDate) {
    filters.push(`issueDate <= $toDate`);
    params.toDate = toDate;
  }
  if (status) {
    filters.push(`status == $status`);
    params.status = status;
  }
  if (search && search.trim()) {
    filters.push(`(poNumber match $search || vendor.name match $search || vendor.company match $search || poHeading match $search || vendor.email match $search || vendor.trn match $search)`);
    params.search = `*${search.trim()}*`;
  }

  if (filters.length > 0) {
    query += `[${filters.join(" && ")}]`;
  }

  query += ` | order(_createdAt desc)`;

  if (limit && limit > 0) {
    query += `[0...${limit}]`;
  }

  const data = await sanityClient.fetch<PurchaseOrderTypes[]>(query, params);
  return data || [];
}

export async function createPurchaseOrder(payload: PurchaseOrderPayload): Promise<PurchaseOrderActionResult> {
  try {
    const doc = {
      _type: "addPurchaseOrder" as const,
      poHeading: payload.poHeading,
      poNumber: payload.poNumber,
      currency: payload.currency || "AED",
      status: payload.status || "Pending",
      issueDate: payload.issueDate,
      ...(payload.deliveryDate ? { deliveryDate: payload.deliveryDate } : {}),
      vendor: buildVendor(payload.vendor),
      items: buildItems(payload.items),
      poConditions: payload.poConditions || "",
      vat: buildVat(payload),
      totals: payload.totals,
    };

    const result = (await sanityClient.create(doc)) as PurchaseOrderTypes;
    return { success: true, message: "Purchase order saved successfully", data: result };
  } catch (error) {
    console.error("createPurchaseOrder error:", error);
    return { success: false, message: "Failed to save purchase order" };
  }
}

export async function updatePurchaseOrder(id: string, payload: PurchaseOrderPayload): Promise<PurchaseOrderActionResult> {
  try {
    const doc = {
      poHeading: payload.poHeading,
      poNumber: payload.poNumber,
      currency: payload.currency || "AED",
      status: payload.status || "Pending",
      issueDate: payload.issueDate,
      deliveryDate: payload.deliveryDate || null,
      vendor: buildVendor(payload.vendor),
      items: buildItems(payload.items),
      poConditions: payload.poConditions || "",
      vat: buildVat(payload),
      totals: payload.totals,
    };

    const result = await sanityClient.patch(id).set(doc).commit<PurchaseOrderTypes>();
    return { success: true, message: "Purchase order updated successfully", data: result };
  } catch (error) {
    console.error("updatePurchaseOrder error:", error);
    return { success: false, message: "Failed to update purchase order" };
  }
}

export async function updatePOStatus(id: string, status: PurchaseOrderStatus): Promise<PurchaseOrderActionResult> {
  try {
    if (!id) return { success: false, message: "Invalid PO id" };
    const result = await sanityClient.patch(id).set({ status }).commit<PurchaseOrderTypes>();
    return { success: true, message: `Status updated to ${status}`, data: result };
  } catch (error) {
    console.error("updatePOStatus error:", error);
    return { success: false, message: "Failed to update status" };
  }
}

export async function deletePurchaseOrder(id: string): Promise<PurchaseOrderActionResult> {
  try {
    if (!id) return { success: false, message: "Invalid purchase order id" };
    await sanityClient.delete(id);
    return { success: true, message: "Purchase order deleted successfully" };
  } catch (error) {
    console.error("deletePurchaseOrder error:", error);
    return { success: false, message: "Failed to delete purchase order" };
  }
}

export async function fetchUniqueVendors(): Promise<VendorSuggestion[]> {
  try {
    const pos = await sanityClient.fetch<Array<{ vendor?: VendorSuggestion }>>(`*[_type == "addPurchaseOrder" && defined(vendor.name)]{ vendor }`);
    const map = new Map<string, VendorSuggestion>();
    for (const po of pos) {
      if (po.vendor && po.vendor.name) {
        const key = po.vendor.name.trim().toLowerCase();
        if (!map.has(key)) {
          map.set(key, po.vendor);
        }
      }
    }
    return Array.from(map.values());
  } catch (error) {
    console.error("fetchUniqueVendors error:", error);
    return [];
  }
}
