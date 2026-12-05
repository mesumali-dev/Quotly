"use server";

import { revalidatePath } from "next/cache";
import * as quotationService from "@/lib/quotation/quotation-service";
import type { QuotationPayload, QuotationActionResult } from "@/types/quotation";

const QUOTATIONS_PATH = "/ManageQuotations";

export async function createQuotation(payload: QuotationPayload): Promise<QuotationActionResult> {
  const result = await quotationService.createQuotation(payload);
  revalidatePath(QUOTATIONS_PATH);
  return result;
}

export async function updateQuotation(id: string, payload: QuotationPayload): Promise<QuotationActionResult> {
  const result = await quotationService.updateQuotation(id, payload);
  revalidatePath(QUOTATIONS_PATH);
  return result;
}

export async function deleteQuotation(id: string): Promise<QuotationActionResult> {
  const result = await quotationService.deleteQuotation(id);
  revalidatePath(QUOTATIONS_PATH);
  return result;
}

export async function convertQuotationToInvoice(quotationId: string) {
  const result = await quotationService.convertQuotationToInvoice(quotationId);
  revalidatePath(QUOTATIONS_PATH);
  revalidatePath("/ManageInvoices");
  return result;
}
