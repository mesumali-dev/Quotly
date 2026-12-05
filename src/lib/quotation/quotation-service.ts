import { v4 as uuidv4 } from "uuid";
import { sanityClient } from "@/sanity/lib/sanityClient";
import type { QuotationTypes } from "@/types/quotationTypes";
import type { QuotationPayload, QuotationActionResult } from "@/types/quotation";
import type { InvoiceTypes } from "@/types/invoiceTypes";

// <======< Types & Interfaces >======>
export interface GetQuotationsOptions {
  limit?: number;
  fromDate?: string;
  toDate?: string;
  search?: string;
}

export interface ConvertToInvoiceResult {
  success: boolean;
  message: string;
  invoice?: InvoiceTypes;
}

// <======< Helper Building Functions >======>
function buildItems(items: QuotationPayload["items"]) {
  return (items || []).map((it) => ({
    _key: it._key || uuidv4(),
    _type: "quotationItem" as const,
    itemName: it.itemName,
    ...(it.itemDescription ? { itemDescription: it.itemDescription } : {}),
    itemRate: it.itemRate,
    itemQty: it.itemQty,
    itemAmount: it.itemAmount,
  }));
}

function buildClient(client: QuotationPayload["client"]) {
  return {
    _type: "client" as const,
    name: client.name,
    company: client.company,
    contact: client.contact,
    address: client.address,
    ...(client.email?.trim() ? { email: client.email.trim() } : {}),
  };
}

function buildVat(payload: QuotationPayload) {
  if (!payload.vat) {
    return {
      isApplied: false,
      percentage: "",
      vatAmount: 0,
    };
  }
  return {
    isApplied: !!payload.vat.isApplied,
    percentage: payload.vat.percentage,
    vatAmount: payload.vat.vatAmount,
  };
}

function buildTax(payload: QuotationPayload) {
  return {
    isApplied: payload.tax.isApplied,
    percentage: payload.tax.percentage,
    taxAmount: payload.tax.taxAmount,
  };
}

// <======< Quotation Service Functions >======>
export async function getQuotations(options: GetQuotationsOptions = {}): Promise<QuotationTypes[]> {
  const { limit, fromDate, toDate, search } = options;

  let query = `*[_type == "addQuotation"]`;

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
  if (search && search.trim()) {
    filters.push(`(quotationNumber match $search || client.name match $search || client.company match $search || quotationHeading match $search || client.email match $search)`);
    params.search = `*${search.trim()}*`;
  }

  if (filters.length > 0) {
    query += `[${filters.join(" && ")}]`;
  }

  query += ` | order(_createdAt desc)`;

  if (limit && limit > 0) {
    query += `[0...${limit}]`;
  }

  const data = await sanityClient.fetch<QuotationTypes[]>(query, params);
  return data || [];
}

export async function createQuotation(payload: QuotationPayload): Promise<QuotationActionResult> {
  try {
    const doc = {
      _type: "addQuotation" as const,
      quotationHeading: payload.quotationHeading,
      quotationNumber: payload.quotationNumber,
      currency: payload.currency || "AED",
      issueDate: payload.issueDate,
      validTill: payload.validTill,
      client: buildClient(payload.client),
      items: buildItems(payload.items),
      quotationConditions: payload.quotationConditions,
      vat: buildVat(payload),
      tax: buildTax(payload),
      totals: payload.totals,
    };

    const result = (await sanityClient.create(doc)) as QuotationTypes;
    return { success: true, message: "Quotation saved successfully", data: result };
  } catch (error) {
    console.error("createQuotation error:", error);
    return { success: false, message: "Failed to save quotation" };
  }
}

export async function updateQuotation(id: string, payload: QuotationPayload): Promise<QuotationActionResult> {
  try {
    const doc = {
      quotationHeading: payload.quotationHeading,
      quotationNumber: payload.quotationNumber,
      currency: payload.currency || "AED",
      issueDate: payload.issueDate,
      validTill: payload.validTill,
      client: buildClient(payload.client),
      items: buildItems(payload.items),
      quotationConditions: payload.quotationConditions,
      vat: buildVat(payload),
      tax: buildTax(payload),
      totals: payload.totals,
    };

    const result = await sanityClient.patch(id).set(doc).commit<QuotationTypes>();
    return { success: true, message: "Quotation updated successfully", data: result };
  } catch (error) {
    console.error("updateQuotation error:", error);
    return { success: false, message: "Failed to update quotation" };
  }
}

export async function deleteQuotation(id: string): Promise<QuotationActionResult> {
  try {
    if (!id) return { success: false, message: "Invalid quotation id" };
    await sanityClient.delete(id);
    return { success: true, message: "Quotation deleted successfully" };
  } catch (error) {
    console.error("deleteQuotation error:", error);
    return { success: false, message: "Failed to delete quotation" };
  }
}

export async function convertQuotationToInvoice(quotationId: string): Promise<ConvertToInvoiceResult> {
  try {
    const existing = await sanityClient.fetch<{ _id: string } | null>(`*[_type == "addInvoice" && quotationId == $quotationId][0]{ _id }`, { quotationId });
    if (existing) {
      return { success: false, message: "Invoice already exists for this quotation." };
    }

    const quotation = await sanityClient.fetch<QuotationTypes | null>(`*[_type == "addQuotation" && _id == $quotationId][0]`, { quotationId });
    if (!quotation) {
      return { success: false, message: "Quotation not found." };
    }

    const latestInvoice = await sanityClient.fetch<{ invoiceNumber?: string } | null>(`*[_type == "addInvoice"] | order(invoiceNumber desc)[0]{ invoiceNumber }`);
    let nextNumber = 1;
    if (latestInvoice?.invoiceNumber) {
      const numericPart = parseInt(latestInvoice.invoiceNumber.replace(/[^\d]/g, ""), 10);
      if (!Number.isNaN(numericPart)) nextNumber = numericPart + 1;
    }
    const nextInvoiceNumber = `INV-${String(nextNumber).padStart(4, "0")}`;

    const invoice = (await sanityClient.create({
      _type: "addInvoice",
      quotationId,
      relatedQuotation: quotation.quotationNumber,
      invoiceNumber: nextInvoiceNumber,
      invoiceHeading: quotation.quotationHeading,
      invoiceConditions: quotation.quotationConditions,
      client: quotation.client,
      items: quotation.items,
      totals: quotation.totals,
      vat: quotation.vat,
      tax: quotation.tax,
      currency: quotation.currency || "AED",
      issueDate: quotation.issueDate,
      validTill: quotation.validTill,
    })) as InvoiceTypes;

    return { success: true, message: "Quotation converted to invoice successfully.", invoice };
  } catch (error) {
    console.error("convertQuotationToInvoice error:", error);
    return { success: false, message: "Error converting quotation to invoice." };
  }
}
