"use server";

import { revalidatePath } from "next/cache";
import { v4 as uuidv4 } from "uuid";
import { sanityClient } from "@/sanity/lib/sanityClient";
import type { InvoicePayload, InvoiceActionResult } from "@/types/invoice";
import type { InvoiceTypes } from "@/types/invoiceTypes";

const INVOICES_PATH = "/ManageInvoices";

function buildItems(items: InvoicePayload["items"]) {
  return items.map((item) => ({
    _type: "invoiceItem" as const,
    _key: item._key || uuidv4(),
    itemName: item.itemName,
    ...(item.itemDescription ? { itemDescription: item.itemDescription } : {}),
    itemRate: item.itemRate,
    itemQty: item.itemQty,
    itemAmount: item.itemAmount,
  }));
}

function buildClient(client: InvoicePayload["client"]) {
  return {
    _type: "client" as const,
    name: client.name,
    company: client.company,
    contact: client.contact,
    address: client.address,
    ...(client.email?.trim() ? { email: client.email.trim() } : {}),
  };
}

function buildVat(payload: InvoicePayload) {
  if (!payload.vat) {
    return {
      isApplied: false,
      percentage: "",
      vatAmount: 0,
    };
  }
  const vatAmount = payload.vat.isApplied && payload.vat.percentage ? (Number(payload.totals.subTotal) * Number(payload.vat.percentage)) / 100 : 0;
  return { isApplied: payload.vat.isApplied, percentage: payload.vat.percentage, vatAmount };
}

function buildTax(payload: InvoicePayload) {
  const taxAmount = payload.tax.isApplied && payload.tax.percentage ? (Number(payload.totals.subTotal) * Number(payload.tax.percentage)) / 100 : 0;
  return { isApplied: payload.tax.isApplied, percentage: payload.tax.percentage, taxAmount };
}

export async function createInvoice(payload: InvoicePayload): Promise<InvoiceActionResult> {
  try {
    const doc = {
      _type: "addInvoice" as const,
      invoiceHeading: payload.invoiceHeading,
      invoiceNumber: payload.invoiceNumber,
      currency: payload.currency || "AED",
      issueDate: payload.issueDate,
      validTill: payload.validTill,
      client: buildClient(payload.client),
      items: buildItems(payload.items),
      invoiceConditions: payload.invoiceConditions,
      vat: buildVat(payload),
      tax: buildTax(payload),
      totals: payload.totals,
    };

    const result = (await sanityClient.create(doc)) as InvoiceTypes;
    revalidatePath(INVOICES_PATH);
    return { success: true, message: "Invoice saved successfully", data: result };
  } catch (error) {
    console.error("createInvoice error:", error);
    return { success: false, message: "Failed to save invoice" };
  }
}

export async function updateInvoice(id: string, payload: InvoicePayload): Promise<InvoiceActionResult> {
  try {
    const doc = {
      invoiceHeading: payload.invoiceHeading,
      invoiceNumber: payload.invoiceNumber,
      currency: payload.currency || "AED",
      issueDate: payload.issueDate,
      validTill: payload.validTill,
      client: buildClient(payload.client),
      items: buildItems(payload.items),
      invoiceConditions: payload.invoiceConditions,
      vat: buildVat(payload),
      tax: buildTax(payload),
      totals: payload.totals,
    };

    const result = await sanityClient.patch(id).set(doc).commit<InvoiceTypes>();
    revalidatePath(INVOICES_PATH);
    return { success: true, message: "Invoice updated successfully", data: result };
  } catch (error) {
    console.error("updateInvoice error:", error);
    return { success: false, message: "Failed to update invoice" };
  }
}

export async function deleteInvoice(id: string): Promise<InvoiceActionResult> {
  try {
    if (!id) return { success: false, message: "Invalid invoice id" };
    await sanityClient.delete(id);
    revalidatePath(INVOICES_PATH);
    return { success: true, message: "Invoice deleted successfully" };
  } catch (error) {
    console.error("deleteInvoice error:", error);
    return { success: false, message: "Failed to delete invoice" };
  }
}
