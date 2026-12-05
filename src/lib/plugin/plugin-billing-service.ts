import { v4 as uuidv4 } from "uuid";
import { buildDashboardViewModel } from "@/components/Dashboard/buildDashboardViewModel";
import { getClients } from "@/lib/client/client-service";
import { getInvoices } from "@/lib/invoice/invoice-service";
import * as quotationService from "@/lib/quotation/quotation-service";
import { getSlips } from "@/lib/slip/slip-service";
import { sanityClient } from "@/sanity/lib/sanityClient";
import { fetchDashboardData } from "@/sanity/queries/dashboard";
import { computeNextInvoiceNumber } from "@/sanity/queries/invoice";
import { computeNextQuotationNumber } from "@/sanity/queries/quotation";
import { fetchCompanySettings } from "@/sanity/queries/settings";
import { computeNextSlipNumber } from "@/sanity/queries/slip";
import { fetchTerms, type Term } from "@/sanity/queries/terms";
import type { DashboardPeriod } from "@/types/dashboard";
import type { InvoicePayload } from "@/types/invoice";
import type { InvoiceTypes } from "@/types/invoiceTypes";
import type { QuotationPayload } from "@/types/quotation";
import type { QuotationTypes } from "@/types/quotationTypes";
import type { SlipPayload } from "@/types/slip";
import type { SlipType } from "@/types/slipTypes";
import type { clientsType } from "@/types/clientTypes";
import { createSignedPdfToken, logPluginActivity, type PdfResourceType } from "./plugin-auth-service";

export interface PluginLineItemInput {
  itemName: string;
  itemDescription?: string;
  itemRate: number;
  itemQty: number;
}

export interface CreatePluginQuotationInput {
  clientId?: string;
  clientName: string;
  clientCompany?: string;
  clientContact?: string;
  clientAddress?: string;
  clientEmail?: string;
  quotationHeading?: string;
  quotationNumber?: string;
  issueDate?: string;
  validTill?: string;
  validDays?: number;
  currency?: "PKR" | "AED";
  items: PluginLineItemInput[];
  vatPercentage?: number;
  taxPercentage?: number;
  customConditionsHtml?: string;
  includeDefaultTerms?: boolean;
  platform?: string;
}

export interface CreatePluginInvoiceInput {
  clientId?: string;
  clientName: string;
  clientCompany?: string;
  clientContact?: string;
  clientAddress?: string;
  clientEmail?: string;
  invoiceHeading?: string;
  invoiceNumber?: string;
  issueDate?: string;
  validTill?: string;
  validDays?: number;
  currency?: "PKR" | "AED";
  items: PluginLineItemInput[];
  vatPercentage?: number;
  taxPercentage?: number;
  customConditionsHtml?: string;
  includeDefaultTerms?: boolean;
  platform?: string;
}

export interface CreatePluginSlipInput {
  invoiceId?: string;
  invoiceNumber?: string;
  slipNumber?: string;
  paymentDate?: string;
  payerName?: string;
  payerContact?: string;
  paymentMode?: "Cash" | "Bank" | "Cheque" | "Online";
  paymentOption?: "Full" | "Partial" | "Unpaid";
  totalAmount?: number;
  receivedAmount?: number;
  paymentPurpose?: string;
  platform?: string;
}

function buildIsoDate(daysOffset = 0): string {
  const date = new Date();
  if (daysOffset !== 0) {
    date.setDate(date.getDate() + daysOffset);
  }
  return date.toISOString().split("T")[0];
}

function cleanPlainText(value?: string): string {
  if (!value) return "";
  return value
    .replace(/\r\n?/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[-_]{3,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeConditionsHtml(html?: string): string {
  if (!html) return "";
  return html
    .replace(/<hr\s*\/?>/gi, "")
    .replace(/[-_]{5,}/g, "")
    .trim();
}

function formatTermsHtml(terms: Term[]): string {
  return terms
    .map((term) => `<h3>${cleanPlainText(term.title)}</h3>${sanitizeConditionsHtml(term.content)}`)
    .join("");
}

function calculateDocumentTotals(
  items: PluginLineItemInput[],
  vatRate: number,
  taxRate: number,
) {
  const builtItems = items.map((item) => {
    const rate = Number(item.itemRate) || 0;
    const qty = Number(item.itemQty) || 1;
    const cleanedDesc = cleanPlainText(item.itemDescription);
    return {
      _key: uuidv4(),
      itemName: cleanPlainText(item.itemName) || "Service Item",
      ...(cleanedDesc ? { itemDescription: cleanedDesc } : {}),
      itemRate: rate,
      itemQty: qty,
      itemAmount: Number((rate * qty).toFixed(2)),
    };
  });

  const subTotal = Number(builtItems.reduce((sum, item) => sum + item.itemAmount, 0).toFixed(2));
  const vatAmount = vatRate > 0 ? Number(((subTotal * vatRate) / 100).toFixed(2)) : 0;
  const taxAmount = taxRate > 0 ? Number(((subTotal * taxRate) / 100).toFixed(2)) : 0;
  const grandTotal = Number((subTotal + vatAmount + taxAmount).toFixed(2));

  return { builtItems, subTotal, vatAmount, taxAmount, grandTotal };
}

export function buildSignedPdfUrl(origin: string, type: PdfResourceType, id: string): string {
  const baseOrigin = origin.replace(/\/$/, "");
  const token = createSignedPdfToken(type, id);
  return `${baseOrigin}/api/plugin/pdf/${type}/${id}?token=${encodeURIComponent(token)}`;
}

// <======< Company & Reference Context >======>
export async function getCompanyPluginContext() {
  const [company, terms] = await Promise.all([fetchCompanySettings(), fetchTerms()]);
  return {
    company: company || {
      companyName: "Quotly",
      defaultCurrency: "PKR" as const,
      defaultVatTax: 0,
    },
    termsCount: terms.length,
    terms: terms.map((t) => ({ _id: t._id, title: t.title, order: t.order ?? 0 })),
  };
}

// <======< Client Helpers >======>
export async function listClientsForPlugin(options: { search?: string; limit?: number }) {
  const clients = await getClients({ search: options.search, limit: options.limit ?? 20 });
  return clients.map((c) => ({
    _id: c._id,
    clientName: c.clientName,
    clientType: c.clientType,
    clientPhone: c.clientPhone,
    clientEmail: c.clientEmail,
    clientAddress: c.clientAddress,
  }));
}

export async function createClientForPlugin(input: {
  clientName: string;
  clientPhone: string;
  clientAddress: string;
  clientType?: string;
  clientEmail?: string;
  platform?: string;
}) {
  const created = (await sanityClient.create({
    _type: "addClient",
    clientName: input.clientName.trim(),
    clientPhone: input.clientPhone.trim(),
    clientAddress: input.clientAddress.trim(),
    clientType: input.clientType?.trim() || "Company",
    ...(input.clientEmail?.trim() ? { clientEmail: input.clientEmail.trim() } : {}),
  })) as clientsType;

  await logPluginActivity({
    toolName: "create_client",
    platform: input.platform || "mcp",
    resourceType: "client",
    resourceId: created._id,
    summary: `Created client "${created.clientName}"`,
    status: "success",
  });

  return created;
}

async function resolveClientInfo(input: {
  clientId?: string;
  clientName: string;
  clientCompany?: string;
  clientContact?: string;
  clientAddress?: string;
  clientEmail?: string;
  platform?: string;
}) {
  let matched: clientsType | undefined;

  if (input.clientId) {
    matched =
      (await sanityClient.fetch<clientsType | null>(
        `*[_type == "addClient" && _id == $id][0]`,
        { id: input.clientId },
      )) ?? undefined;
  }

  if (!matched && input.clientName.trim()) {
    const matches = await getClients({ search: input.clientName.trim(), limit: 5 });
    matched =
      matches.find((c) => c.clientName.toLowerCase() === input.clientName.trim().toLowerCase()) ||
      matches[0];
  }

  if (matched) {
    return {
      name: input.clientName.trim() || matched.clientName,
      company: input.clientCompany?.trim() || matched.clientType || "Company",
      contact: input.clientContact?.trim() || matched.clientPhone || "N/A",
      address: input.clientAddress?.trim() || matched.clientAddress || "N/A",
      email: input.clientEmail?.trim() || matched.clientEmail || undefined,
    };
  }

  // Create new client record in directory when not yet registered
  const created = (await sanityClient.create({
    _type: "addClient",
    clientName: input.clientName.trim(),
    clientType: input.clientCompany?.trim() || "Company",
    clientPhone: input.clientContact?.trim() || "N/A",
    clientAddress: input.clientAddress?.trim() || "N/A",
    ...(input.clientEmail?.trim() ? { clientEmail: input.clientEmail.trim() } : {}),
  })) as clientsType;

  await logPluginActivity({
    toolName: "auto_create_client",
    platform: input.platform || "mcp",
    resourceType: "client",
    resourceId: created._id,
    summary: `Auto-added new client "${created.clientName}"`,
    status: "success",
  });

  return {
    name: created.clientName,
    company: created.clientType,
    contact: created.clientPhone,
    address: created.clientAddress,
    email: created.clientEmail,
  };
}

// <======< Quotations >======>
export async function createQuotationViaPlugin(input: CreatePluginQuotationInput, origin: string) {
  const [company, terms, existingQuotations, client] = await Promise.all([
    fetchCompanySettings(),
    fetchTerms(),
    quotationService.getQuotations(),
    resolveClientInfo(input),
  ]);

  const currency = input.currency || company?.defaultCurrency || "PKR";
  const vatRate =
    typeof input.vatPercentage === "number"
      ? input.vatPercentage
      : Number(company?.defaultVatTax ?? 0);
  const taxRate = typeof input.taxPercentage === "number" ? input.taxPercentage : 0;

  const { builtItems, subTotal, vatAmount, taxAmount, grandTotal } = calculateDocumentTotals(
    input.items,
    vatRate,
    taxRate,
  );

  const quotationNumber = input.quotationNumber?.trim() || computeNextQuotationNumber(existingQuotations);
  const issueDate = input.issueDate || buildIsoDate(0);
  const validTill = input.validTill || buildIsoDate(input.validDays ?? 15);
  const includeTerms = input.includeDefaultTerms !== false;
  const conditions = input.customConditionsHtml
    ? sanitizeConditionsHtml(input.customConditionsHtml)
    : includeTerms
      ? formatTermsHtml(terms)
      : "";

  const payload: QuotationPayload = {
    quotationHeading: input.quotationHeading?.trim() || `Quotation for ${client.name}`,
    quotationNumber,
    issueDate,
    validTill,
    currency,
    client,
    items: builtItems,
    quotationConditions: conditions,
    vat: {
      isApplied: vatRate > 0,
      percentage: vatRate > 0 ? String(vatRate) : "",
      vatAmount,
    },
    tax: {
      isApplied: taxRate > 0,
      percentage: taxRate > 0 ? String(taxRate) : "",
      taxAmount,
    },
    totals: {
      subTotal,
      vatAmount,
      taxAmount,
      grandTotal,
    },
  };

  const result = await quotationService.createQuotation(payload);
  if (!result.success || !result.data) {
    await logPluginActivity({
      toolName: "create_quotation",
      platform: input.platform || "mcp",
      resourceType: "quotation",
      resourceNumber: quotationNumber,
      summary: result.message || "Failed to create quotation",
      status: "error",
    });
    return { success: false as const, message: result.message || "Failed to create quotation" };
  }

  const created = result.data;
  const pdfDownloadUrl = buildSignedPdfUrl(origin, "quotation", created._id);

  await logPluginActivity({
    toolName: "create_quotation",
    platform: input.platform || "mcp",
    resourceType: "quotation",
    resourceId: created._id,
    resourceNumber: created.quotationNumber,
    summary: `Created quotation ${created.quotationNumber} for ${client.name} (${grandTotal.toFixed(2)} ${currency})`,
    status: "success",
  });

  return {
    success: true as const,
    quotation: {
      _id: created._id,
      quotationNumber: created.quotationNumber,
      quotationHeading: created.quotationHeading,
      clientName: created.client.name,
      issueDate: created.issueDate,
      validTill: created.validTill,
      currency,
      totals: created.totals,
    },
    pdfDownloadUrl,
    portalUrl: `${origin.replace(/\/$/, "")}/ManageQuotations`,
  };
}

export async function listQuotationsForPlugin(
  options: { search?: string; fromDate?: string; toDate?: string; limit?: number },
  origin: string,
) {
  const quotations = await quotationService.getQuotations({
    search: options.search,
    fromDate: options.fromDate,
    toDate: options.toDate,
    limit: options.limit ?? 15,
  });

  return quotations.map((q: QuotationTypes) => ({
    _id: q._id,
    quotationNumber: q.quotationNumber,
    quotationHeading: q.quotationHeading,
    clientName: q.client?.name,
    issueDate: q.issueDate,
    validTill: q.validTill,
    currency: q.currency || "PKR",
    grandTotal: q.totals?.grandTotal ?? 0,
    pdfDownloadUrl: buildSignedPdfUrl(origin, "quotation", q._id),
  }));
}

export async function convertQuotationToInvoiceViaPlugin(
  input: { quotationId?: string; quotationNumber?: string; platform?: string },
  origin: string,
) {
  let targetId = input.quotationId;
  if (!targetId && input.quotationNumber) {
    const match = await sanityClient.fetch<{ _id: string } | null>(
      `*[_type == "addQuotation" && quotationNumber == $num][0]{ _id }`,
      { num: input.quotationNumber.trim() },
    );
    targetId = match?._id;
  }

  if (!targetId) {
    return { success: false as const, message: "Quotation not found. Provide a valid quotationId or quotationNumber." };
  }

  const res = await quotationService.convertQuotationToInvoice(targetId);
  if (!res.success || !res.invoice) {
    return { success: false as const, message: res.message };
  }

  const pdfDownloadUrl = buildSignedPdfUrl(origin, "invoice", res.invoice._id);
  await logPluginActivity({
    toolName: "convert_quotation_to_invoice",
    platform: input.platform || "mcp",
    resourceType: "invoice",
    resourceId: res.invoice._id,
    resourceNumber: res.invoice.invoiceNumber,
    summary: `Converted quotation ${res.invoice.relatedQuotation || targetId} to invoice ${res.invoice.invoiceNumber}`,
    status: "success",
  });

  return {
    success: true as const,
    invoice: {
      _id: res.invoice._id,
      invoiceNumber: res.invoice.invoiceNumber,
      relatedQuotation: res.invoice.relatedQuotation,
      clientName: res.invoice.client?.name,
      currency: res.invoice.currency || "PKR",
      totals: res.invoice.totals,
    },
    pdfDownloadUrl,
    portalUrl: `${origin.replace(/\/$/, "")}/ManageInvoices`,
  };
}

// <======< Invoices >======>
export async function createInvoiceViaPlugin(input: CreatePluginInvoiceInput, origin: string) {
  const [company, terms, existingInvoices, client] = await Promise.all([
    fetchCompanySettings(),
    fetchTerms(),
    getInvoices(),
    resolveClientInfo(input),
  ]);

  const currency = input.currency || company?.defaultCurrency || "PKR";
  const vatRate =
    typeof input.vatPercentage === "number"
      ? input.vatPercentage
      : Number(company?.defaultVatTax ?? 0);
  const taxRate = typeof input.taxPercentage === "number" ? input.taxPercentage : 0;

  const { builtItems, subTotal, vatAmount, taxAmount, grandTotal } = calculateDocumentTotals(
    input.items,
    vatRate,
    taxRate,
  );

  const invoiceNumber = input.invoiceNumber?.trim() || computeNextInvoiceNumber(existingInvoices);
  const issueDate = input.issueDate || buildIsoDate(0);
  const validTill = input.validTill || buildIsoDate(input.validDays ?? 15);
  const includeTerms = input.includeDefaultTerms !== false;
  const conditions = input.customConditionsHtml
    ? sanitizeConditionsHtml(input.customConditionsHtml)
    : includeTerms
      ? formatTermsHtml(terms)
      : "";

  const payload: InvoicePayload = {
    invoiceHeading: input.invoiceHeading?.trim() || `Invoice for ${client.name}`,
    invoiceNumber,
    issueDate,
    validTill,
    currency,
    client,
    items: builtItems,
    invoiceConditions: conditions,
    vat: {
      isApplied: vatRate > 0,
      percentage: vatRate > 0 ? String(vatRate) : "",
      vatAmount,
    },
    tax: {
      isApplied: taxRate > 0,
      percentage: taxRate > 0 ? String(taxRate) : "",
      taxAmount,
    },
    totals: {
      subTotal,
      vatAmount,
      taxAmount,
      grandTotal,
    },
  };

  const doc = {
    _type: "addInvoice" as const,
    invoiceHeading: payload.invoiceHeading,
    invoiceNumber: payload.invoiceNumber,
    currency: payload.currency || "PKR",
    issueDate: payload.issueDate,
    validTill: payload.validTill,
    client: {
      _type: "client" as const,
      ...payload.client,
    },
    items: payload.items.map((item) => ({ _type: "invoiceItem" as const, ...item })),
    invoiceConditions: payload.invoiceConditions,
    vat: payload.vat,
    tax: payload.tax,
    totals: payload.totals,
  };

  const created = (await sanityClient.create(doc)) as InvoiceTypes;
  const pdfDownloadUrl = buildSignedPdfUrl(origin, "invoice", created._id);

  await logPluginActivity({
    toolName: "create_invoice",
    platform: input.platform || "mcp",
    resourceType: "invoice",
    resourceId: created._id,
    resourceNumber: created.invoiceNumber,
    summary: `Created invoice ${created.invoiceNumber} for ${client.name} (${grandTotal.toFixed(2)} ${currency})`,
    status: "success",
  });

  return {
    success: true as const,
    invoice: {
      _id: created._id,
      invoiceNumber: created.invoiceNumber,
      invoiceHeading: created.invoiceHeading,
      clientName: created.client.name,
      issueDate: created.issueDate,
      validTill: created.validTill,
      currency,
      totals: created.totals,
    },
    pdfDownloadUrl,
    portalUrl: `${origin.replace(/\/$/, "")}/ManageInvoices`,
  };
}

export async function listInvoicesForPlugin(
  options: { search?: string; fromDate?: string; toDate?: string; limit?: number },
  origin: string,
) {
  const [invoices, slips] = await Promise.all([
    getInvoices({
      search: options.search,
      fromDate: options.fromDate,
      toDate: options.toDate,
      limit: options.limit ?? 15,
    }),
    getSlips(),
  ]);

  return invoices.map((inv: InvoiceTypes) => {
    const paid = slips
      .filter((s) => s.invoiceId === inv._id || s.refInvoiceNumber === inv.invoiceNumber)
      .reduce((sum, s) => sum + (Number(s.lastReceived) || 0), 0);
    const grandTotal = inv.totals?.grandTotal ?? 0;
    const pendingAmount = Math.max(0, Number((grandTotal - paid).toFixed(2)));

    return {
      _id: inv._id,
      invoiceNumber: inv.invoiceNumber,
      invoiceHeading: inv.invoiceHeading,
      clientName: inv.client?.name,
      issueDate: inv.issueDate,
      validTill: inv.validTill,
      currency: inv.currency || "PKR",
      grandTotal,
      paidAmount: paid,
      pendingAmount,
      pdfDownloadUrl: buildSignedPdfUrl(origin, "invoice", inv._id),
    };
  });
}

// <======< Payment Slips >======>
export async function createSlipViaPlugin(input: CreatePluginSlipInput, origin: string) {
  const existingSlips = await getSlips();

  let matchedInvoice: InvoiceTypes | null = null;
  if (input.invoiceId) {
    matchedInvoice = await sanityClient.fetch<InvoiceTypes | null>(
      `*[_type == "addInvoice" && _id == $id][0]`,
      { id: input.invoiceId },
    );
  } else if (input.invoiceNumber) {
    matchedInvoice = await sanityClient.fetch<InvoiceTypes | null>(
      `*[_type == "addInvoice" && invoiceNumber == $num][0]`,
      { num: input.invoiceNumber.trim() },
    );
  }

  const refInvoiceNumber = matchedInvoice?.invoiceNumber || input.invoiceNumber?.trim() || "";
  const payerName = input.payerName?.trim() || matchedInvoice?.client?.name || "";
  if (!payerName) {
    return {
      success: false as const,
      message: "payerName (or a valid invoiceId / invoiceNumber) is required.",
    };
  }

  const payerContact = input.payerContact?.trim() || matchedInvoice?.client?.contact || "N/A";
  const previousReceived = matchedInvoice
    ? existingSlips
        .filter((s) => s.invoiceId === matchedInvoice?._id || s.refInvoiceNumber === matchedInvoice?.invoiceNumber)
        .reduce((sum, s) => sum + (Number(s.lastReceived) || 0), 0)
    : 0;

  const totalAmount =
    typeof input.totalAmount === "number"
      ? input.totalAmount
      : matchedInvoice?.totals?.grandTotal ?? 0;

  const paymentOption = input.paymentOption || "Full";
  const lastReceived =
    paymentOption === "Unpaid"
      ? 0
      : typeof input.receivedAmount === "number"
        ? input.receivedAmount
        : Math.max(0, Number((totalAmount - previousReceived).toFixed(2)));

  const totalReceived = Number((previousReceived + lastReceived).toFixed(2));
  const pendingAmount = Math.max(0, Number((totalAmount - totalReceived).toFixed(2)));
  const slipNumber = input.slipNumber?.trim() || computeNextSlipNumber(existingSlips);

  const payload: SlipPayload = {
    ...(matchedInvoice ? { invoiceId: matchedInvoice._id, relatedInvoice: matchedInvoice.invoiceNumber } : {}),
    slipNumber,
    refInvoiceNumber,
    paymentDate: input.paymentDate || buildIsoDate(0),
    payerName,
    payerContact,
    paymentMode: input.paymentMode || "Bank",
    totalAmount,
    totalReceived,
    lastReceived,
    pendingAmount,
    paymentPurpose:
      input.paymentPurpose?.trim() ||
      (refInvoiceNumber ? `Payment against ${refInvoiceNumber}` : "Payment collection"),
    paymentOption:
      pendingAmount === 0 && totalReceived > 0 ? "Full" : totalReceived === 0 ? "Unpaid" : "Partial",
  };

  const created = (await sanityClient.create({ _type: "addSlip", ...payload })) as SlipType;
  const pdfDownloadUrl = buildSignedPdfUrl(origin, "slip", created._id);

  await logPluginActivity({
    toolName: "create_payment_slip",
    platform: input.platform || "mcp",
    resourceType: "slip",
    resourceId: created._id,
    resourceNumber: created.slipNumber,
    summary: `Created payment slip ${created.slipNumber} for ${payerName} (Received ${lastReceived.toFixed(2)})`,
    status: "success",
  });

  return {
    success: true as const,
    slip: {
      _id: created._id,
      slipNumber: created.slipNumber,
      refInvoiceNumber: created.refInvoiceNumber,
      payerName: created.payerName,
      paymentDate: created.paymentDate,
      paymentMode: created.paymentMode,
      paymentOption: created.paymentOption,
      totalAmount: created.totalAmount,
      lastReceived: created.lastReceived,
      totalReceived: created.totalReceived,
      pendingAmount: created.pendingAmount,
    },
    pdfDownloadUrl,
    portalUrl: `${origin.replace(/\/$/, "")}/ManageSlips`,
  };
}

export async function listSlipsForPlugin(
  options: { search?: string; fromDate?: string; toDate?: string; limit?: number },
  origin: string,
) {
  const slips = await getSlips({
    search: options.search,
    fromDate: options.fromDate,
    toDate: options.toDate,
    limit: options.limit ?? 15,
  });

  return slips.map((s) => ({
    _id: s._id,
    slipNumber: s.slipNumber,
    refInvoiceNumber: s.refInvoiceNumber,
    payerName: s.payerName,
    paymentDate: s.paymentDate,
    paymentMode: s.paymentMode,
    paymentOption: s.paymentOption,
    totalAmount: s.totalAmount,
    totalReceived: s.totalReceived,
    pendingAmount: s.pendingAmount,
    pdfDownloadUrl: buildSignedPdfUrl(origin, "slip", s._id),
  }));
}

// <======< Dashboard Summary >======>
export async function getDashboardSummaryForPlugin(period: DashboardPeriod = 12) {
  const [raw, company] = await Promise.all([fetchDashboardData(), fetchCompanySettings()]);
  const viewModel = buildDashboardViewModel(raw, period);
  const currency = company?.defaultCurrency || "PKR";

  const totalBilledAmount = Number(
    raw.invoices.reduce((sum, inv) => sum + (Number(inv.totals?.grandTotal) || 0), 0).toFixed(2),
  );
  const totalReceivedAmount = Number(
    raw.slips.reduce((sum, slip) => sum + (Number(slip.lastReceived) || 0), 0).toFixed(2),
  );

  return {
    currency,
    periodMonths: period,
    dateRangeText: viewModel.dateRangeText,
    stats: {
      totalClients: viewModel.counts.clients,
      totalQuotations: viewModel.counts.quotations,
      totalInvoices: viewModel.counts.invoices,
      totalSlips: viewModel.counts.slips,
      totalBilledAmount,
      totalReceivedAmount,
      totalPendingAmount: viewModel.totalPending,
    },
    chartData: viewModel.chartData,
    recentActivities: viewModel.recentActivities.slice(0, 10),
  };
}
