import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import {
  convertQuotationToInvoiceViaPlugin,
  createClientForPlugin,
  createInvoiceViaPlugin,
  createQuotationViaPlugin,
  createSlipViaPlugin,
  getCompanyPluginContext,
  getDashboardSummaryForPlugin,
  listClientsForPlugin,
  listInvoicesForPlugin,
  listQuotationsForPlugin,
  listSlipsForPlugin,
} from "./plugin-billing-service";

export interface QuotlyMcpContext {
  origin: string;
  platform: string;
}

const LineItemSchema = z.object({
  itemName: z.string().min(1).describe("Item or service title"),
  itemDescription: z.string().optional().describe("Optional item description or scope"),
  itemRate: z.number().nonnegative().describe("Unit price"),
  itemQty: z.number().positive().describe("Quantity"),
});

function okResult(data: unknown, summaryLine?: string) {
  const jsonText = JSON.stringify(data, null, 2);
  const text = summaryLine ? `${summaryLine}\n\n${jsonText}` : jsonText;
  return {
    content: [{ type: "text" as const, text }],
  };
}

function errorResult(message: string) {
  return {
    isError: true,
    content: [{ type: "text" as const, text: message }],
  };
}

// <======< Register All Quotly MCP Tools >======>
export function registerQuotlyMcpTools(server: McpServer, context: QuotlyMcpContext) {
  const { origin, platform } = context;

  server.registerTool(
    "get_company_context",
    {
      title: "Get Company Settings & Default Terms",
      description:
        "Fetch Quotly company details, default currency (PKR or AED), default VAT %, and available Terms & Conditions before creating a quotation or invoice.",
      inputSchema: z.object({}),
    },
    async () => {
      const data = await getCompanyPluginContext();
      return okResult(data, "Loaded Quotly company settings and available terms.");
    },
  );

  server.registerTool(
    "list_clients",
    {
      title: "Search / List Clients",
      description: "Search or list existing clients in Quotly by name, phone, email, or company type.",
      inputSchema: z.object({
        search: z.string().optional().describe("Search query (name, phone, email, address)"),
        limit: z.number().int().min(1).max(50).optional().describe("Maximum results (default 20)"),
      }),
    },
    async ({ search, limit }) => {
      const clients = await listClientsForPlugin({ search, limit });
      return okResult({ count: clients.length, clients }, `Found ${clients.length} client(s).`);
    },
  );

  server.registerTool(
    "create_client",
    {
      title: "Create Client",
      description: "Add a new client to the Quotly directory.",
      inputSchema: z.object({
        clientName: z.string().min(1).describe("Client or business name"),
        clientPhone: z.string().min(1).describe("Phone or WhatsApp number"),
        clientAddress: z.string().min(1).describe("Client billing address"),
        clientType: z.string().optional().describe("Self, Organization, Company, or custom label"),
        clientEmail: z.string().optional().describe("Optional client email address"),
      }),
    },
    async (args) => {
      const created = await createClientForPlugin({ ...args, platform });
      return okResult(created, `Client "${created.clientName}" created.`);
    },
  );

  server.registerTool(
    "create_quotation",
    {
      title: "Create Quotation & Generate PDF Link",
      description:
        "Create a complete quotation in Quotly with auto-numbered QUO-XXXX, client lookup/auto-creation, VAT/tax calculations, default terms, and a direct PDF download link.",
      inputSchema: z.object({
        clientId: z.string().optional().describe("Optional existing Sanity client ID"),
        clientName: z.string().min(1).describe("Client or customer name"),
        clientCompany: z.string().optional().describe("Company or organization type"),
        clientContact: z.string().optional().describe("Client contact phone number"),
        clientAddress: z.string().optional().describe("Client billing address"),
        clientEmail: z.string().optional().describe("Client email"),
        quotationHeading: z.string().optional().describe("Quotation title / subject"),
        quotationNumber: z.string().optional().describe("Optional custom number; auto-generated QUO-XXXX if omitted"),
        issueDate: z.string().optional().describe("Issue date YYYY-MM-DD (defaults to today)"),
        validTill: z.string().optional().describe("Expiry date YYYY-MM-DD"),
        validDays: z.number().int().min(1).max(365).optional().describe("Days valid from today if validTill is omitted (default 15)"),
        currency: z.enum(["PKR", "AED"]).optional().describe("Defaults to Company Settings currency (PKR)"),
        items: z.array(LineItemSchema).min(1).describe("Quotation line items"),
        vatPercentage: z.number().min(0).max(100).optional().describe("VAT % (defaults to Company Settings default VAT)"),
        taxPercentage: z.number().min(0).max(100).optional().describe("Additional tax % if applicable"),
        customConditionsHtml: z.string().optional().describe("Custom HTML terms; leave omitted to attach default Terms & Conditions"),
        includeDefaultTerms: z.boolean().optional().describe("Attach configured Terms & Conditions (default true)"),
      }),
    },
    async (args) => {
      const res = await createQuotationViaPlugin({ ...args, platform }, origin);
      if (!res.success) return errorResult(res.message);
      return okResult(
        res,
        `Quotation ${res.quotation.quotationNumber} created for ${res.quotation.clientName}. Download PDF: ${res.pdfDownloadUrl}`,
      );
    },
  );

  server.registerTool(
    "list_quotations",
    {
      title: "List Quotations",
      description: "Search or list existing quotations in Quotly along with their PDF download links.",
      inputSchema: z.object({
        search: z.string().optional().describe("Search by quotation number, client name, or heading"),
        fromDate: z.string().optional().describe("Filter issueDate >= YYYY-MM-DD"),
        toDate: z.string().optional().describe("Filter issueDate <= YYYY-MM-DD"),
        limit: z.number().int().min(1).max(50).optional().describe("Maximum results (default 15)"),
      }),
    },
    async (args) => {
      const quotations = await listQuotationsForPlugin(args, origin);
      return okResult({ count: quotations.length, quotations }, `Found ${quotations.length} quotation(s).`);
    },
  );

  server.registerTool(
    "convert_quotation_to_invoice",
    {
      title: "Convert Quotation to Invoice",
      description: "Convert an existing Quotly quotation (by ID or quotation number like QUO-0001) into an invoice and return the invoice PDF link.",
      inputSchema: z.object({
        quotationId: z.string().optional().describe("Sanity quotation _id"),
        quotationNumber: z.string().optional().describe("Quotation number e.g. QUO-0001"),
      }),
    },
    async (args) => {
      const res = await convertQuotationToInvoiceViaPlugin({ ...args, platform }, origin);
      if (!res.success) return errorResult(res.message);
      return okResult(
        res,
        `Invoice ${res.invoice.invoiceNumber} created from quotation. Download PDF: ${res.pdfDownloadUrl}`,
      );
    },
  );

  server.registerTool(
    "create_invoice",
    {
      title: "Create Invoice & Generate PDF Link",
      description:
        "Create a standalone invoice in Quotly with auto-numbered INV-XXXX, client resolution, VAT/tax totals, default terms, and a direct PDF download link.",
      inputSchema: z.object({
        clientId: z.string().optional().describe("Optional existing Sanity client ID"),
        clientName: z.string().min(1).describe("Client name"),
        clientCompany: z.string().optional().describe("Client company or type"),
        clientContact: z.string().optional().describe("Client phone"),
        clientAddress: z.string().optional().describe("Client address"),
        clientEmail: z.string().optional().describe("Client email"),
        invoiceHeading: z.string().optional().describe("Invoice title / subject"),
        invoiceNumber: z.string().optional().describe("Optional custom number; auto-generated INV-XXXX if omitted"),
        issueDate: z.string().optional().describe("Issue date YYYY-MM-DD"),
        validTill: z.string().optional().describe("Due date YYYY-MM-DD"),
        validDays: z.number().int().min(1).max(365).optional().describe("Days until due if validTill is omitted (default 15)"),
        currency: z.enum(["PKR", "AED"]).optional().describe("Defaults to Company Settings currency (PKR)"),
        items: z.array(LineItemSchema).min(1).describe("Invoice line items"),
        vatPercentage: z.number().min(0).max(100).optional().describe("VAT %"),
        taxPercentage: z.number().min(0).max(100).optional().describe("Additional tax %"),
        customConditionsHtml: z.string().optional().describe("Optional custom HTML terms"),
        includeDefaultTerms: z.boolean().optional().describe("Attach configured Terms & Conditions (default true)"),
      }),
    },
    async (args) => {
      const res = await createInvoiceViaPlugin({ ...args, platform }, origin);
      return okResult(
        res,
        `Invoice ${res.invoice.invoiceNumber} created for ${res.invoice.clientName}. Download PDF: ${res.pdfDownloadUrl}`,
      );
    },
  );

  server.registerTool(
    "list_invoices",
    {
      title: "List Invoices",
      description: "Search or list invoices in Quotly with paid/pending balances and direct PDF download links.",
      inputSchema: z.object({
        search: z.string().optional().describe("Search by invoice number, client name, or heading"),
        fromDate: z.string().optional().describe("Filter issueDate >= YYYY-MM-DD"),
        toDate: z.string().optional().describe("Filter issueDate <= YYYY-MM-DD"),
        limit: z.number().int().min(1).max(50).optional().describe("Maximum results (default 15)"),
      }),
    },
    async (args) => {
      const invoices = await listInvoicesForPlugin(args, origin);
      return okResult({ count: invoices.length, invoices }, `Found ${invoices.length} invoice(s).`);
    },
  );

  server.registerTool(
    "create_payment_slip",
    {
      title: "Create Payment Slip & Generate PDF Link",
      description:
        "Record a full or partial payment slip (linked to an invoice number/ID or standalone payer) and return a direct Payment Slip PDF download link.",
      inputSchema: z.object({
        invoiceId: z.string().optional().describe("Optional Sanity invoice _id"),
        invoiceNumber: z.string().optional().describe("Optional reference invoice number e.g. INV-0001"),
        slipNumber: z.string().optional().describe("Optional custom slip number; auto-generated SLIP-XXXX if omitted"),
        paymentDate: z.string().optional().describe("Payment date YYYY-MM-DD"),
        payerName: z.string().optional().describe("Payer name (auto-filled if invoice is linked)"),
        payerContact: z.string().optional().describe("Payer phone"),
        paymentMode: z.enum(["Cash", "Bank", "Cheque", "Online"]).optional().describe("Default Bank"),
        paymentOption: z.enum(["Full", "Partial", "Unpaid"]).optional().describe("Default Full"),
        totalAmount: z.number().nonnegative().optional().describe("Total due amount (auto-filled from invoice if linked)"),
        receivedAmount: z.number().nonnegative().optional().describe("Amount received in this payment"),
        paymentPurpose: z.string().optional().describe("Description / payment note"),
      }),
    },
    async (args) => {
      const res = await createSlipViaPlugin({ ...args, platform }, origin);
      if (!res.success) return errorResult(res.message);
      return okResult(
        res,
        `Payment slip ${res.slip.slipNumber} created for ${res.slip.payerName}. Download PDF: ${res.pdfDownloadUrl}`,
      );
    },
  );

  server.registerTool(
    "list_payment_slips",
    {
      title: "List Payment Slips",
      description: "Search or list payment slips in Quotly with direct PDF download links.",
      inputSchema: z.object({
        search: z.string().optional().describe("Search by slip number, invoice number, or payer"),
        fromDate: z.string().optional().describe("Filter paymentDate >= YYYY-MM-DD"),
        toDate: z.string().optional().describe("Filter paymentDate <= YYYY-MM-DD"),
        limit: z.number().int().min(1).max(50).optional().describe("Maximum results (default 15)"),
      }),
    },
    async (args) => {
      const slips = await listSlipsForPlugin(args, origin);
      return okResult({ count: slips.length, slips }, `Found ${slips.length} payment slip(s).`);
    },
  );

  server.registerTool(
    "get_dashboard_summary",
    {
      title: "Get Dashboard Summary",
      description: "Get live revenue, received payments, pending balances, quotation/invoice counts, and action-required alerts from Quotly.",
      inputSchema: z.object({
        periodMonths: z.enum(["3", "6", "12"]).optional().describe("Time window in months: 3, 6, or 12 (default 12)"),
      }),
    },
    async ({ periodMonths }) => {
      const period = periodMonths === "3" ? 3 : periodMonths === "6" ? 6 : 12;
      const summary = await getDashboardSummaryForPlugin(period);
      return okResult(summary, `Quotly summary (${period}m): ${summary.stats.totalInvoices} invoices, ${summary.stats.totalQuotations} quotations.`);
    },
  );
}
