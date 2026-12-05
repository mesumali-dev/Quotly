"use server";

import { revalidatePath } from "next/cache";
import * as poService from "@/lib/purchaseOrder/purchase-order-service";
import type { PurchaseOrderStatus } from "@/types/purchaseOrderTypes";
import type { PurchaseOrderPayload, PurchaseOrderActionResult } from "@/types/purchaseOrder";

const PO_PATH = "/ManagePurchaseOrders";

export async function createPurchaseOrder(payload: PurchaseOrderPayload): Promise<PurchaseOrderActionResult> {
  const result = await poService.createPurchaseOrder(payload);
  revalidatePath(PO_PATH);
  return result;
}

export async function updatePurchaseOrder(id: string, payload: PurchaseOrderPayload): Promise<PurchaseOrderActionResult> {
  const result = await poService.updatePurchaseOrder(id, payload);
  revalidatePath(PO_PATH);
  return result;
}

export async function updatePOStatus(id: string, status: PurchaseOrderStatus): Promise<PurchaseOrderActionResult> {
  const result = await poService.updatePOStatus(id, status);
  revalidatePath(PO_PATH);
  return result;
}

export async function deletePurchaseOrder(id: string): Promise<PurchaseOrderActionResult> {
  const result = await poService.deletePurchaseOrder(id);
  revalidatePath(PO_PATH);
  return result;
}
