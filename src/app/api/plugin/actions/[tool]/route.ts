import { NextRequest, NextResponse } from "next/server";
import { getPublicOrigin } from "mcp-handler";
import { z } from "zod";
import { verifyConnectorBearerToken } from "@/lib/plugin/plugin-auth-service";
import {
  convertQuotationToInvoiceViaPlugin,
  createInvoiceViaPlugin,
  createQuotationViaPlugin,
  createSlipViaPlugin,
  getDashboardSummaryForPlugin,
  listClientsForPlugin,
  listInvoicesForPlugin,
  listQuotationsForPlugin,
} from "@/lib/plugin/plugin-billing-service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LineItemSchema = z.object({
  itemName: z.string().min(1),
  itemDescription: z.string().optional(),
  itemRate: z.number().nonnegative(),
  itemQty: z.number().positive(),
});

const DocumentActionSchema = z.object({
  clientId: z.string().optional(),
  clientName: z.string().min(1),
  clientCompany: z.string().optional(),
  clientContact: z.string().optional(),
  clientAddress: z.string().optional(),
  clientEmail: z.string().optional(),
  heading: z.string().optional(),
  quotationHeading: z.string().optional(),
  invoiceHeading: z.string().optional(),
  quotationNumber: z.string().optional(),
  invoiceNumber: z.string().optional(),
  issueDate: z.string().optional(),
  validTill: z.string().optional(),
  validDays: z.number().int().min(1).max(365).optional(),
  currency: z.enum(["PKR", "AED"]).optional(),
  vatPercentage: z.number().min(0).max(100).optional(),
  taxPercentage: z.number().min(0).max(100).optional(),
  includeDefaultTerms: z.boolean().optional(),
  items: z.array(LineItemSchema).min(1),
});

const SlipActionSchema = z.object({
  invoiceId: z.string().optional(),
  invoiceNumber: z.string().optional(),
  slipNumber: z.string().optional(),
  paymentDate: z.string().optional(),
  payerName: z.string().optional(),
  payerContact: z.string().optional(),
  paymentMode: z.enum(["Cash", "Bank", "Cheque", "Online"]).optional(),
  paymentOption: z.enum(["Full", "Partial", "Unpaid"]).optional(),
  totalAmount: z.number().nonnegative().optional(),
  receivedAmount: z.number().nonnegative().optional(),
  paymentPurpose: z.string().optional(),
});

const ListActionSchema = z.object({
  search: z.string().optional(),
  limit: z.number().int().min(1).max(50).optional(),
});

const ConvertActionSchema = z.object({
  quotationId: z.string().optional(),
  quotationNumber: z.string().optional(),
});

const DashboardActionSchema = z.object({
  periodMonths: z.union([z.literal(3), z.literal(6), z.literal(12)]).optional(),
});

// <======< POST /api/plugin/actions/[tool] - REST bridge for OpenAPI Actions >======>
export async function POST(
  req: NextRequest,
  context: { params: Promise<{ tool: string }> },
) {
  try {
    const authHeader = req.headers.get("authorization");
    const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7).trim() : undefined;
    const authInfo = await verifyConnectorBearerToken(token);

    if (!authInfo) {
      return NextResponse.json({ success: false, message: "Unauthorized: Invalid or missing Bearer token." }, { status: 401 });
    }

    const { tool } = await context.params;
    const origin = getPublicOrigin(req);
    const platform = typeof authInfo.extra?.platform === "string" ? authInfo.extra.platform : "chatgpt";
    const rawBody: unknown = await req.json().catch(() => ({}));

    switch (tool) {
      case "create-quotation": {
        const parsed = DocumentActionSchema.safeParse(rawBody);
        if (!parsed.success) {
          return NextResponse.json({ success: false, message: "Invalid quotation payload." }, { status: 400 });
        }
        const data = parsed.data;
        const res = await createQuotationViaPlugin(
          {
            ...data,
            quotationHeading: data.quotationHeading || data.heading,
            platform,
          },
          origin,
        );
        return NextResponse.json(res, { status: res.success ? 200 : 400 });
      }
      case "create-invoice": {
        const parsed = DocumentActionSchema.safeParse(rawBody);
        if (!parsed.success) {
          return NextResponse.json({ success: false, message: "Invalid invoice payload." }, { status: 400 });
        }
        const data = parsed.data;
        const res = await createInvoiceViaPlugin(
          {
            ...data,
            invoiceHeading: data.invoiceHeading || data.heading,
            platform,
          },
          origin,
        );
        return NextResponse.json(res);
      }
      case "convert-quotation": {
        const parsed = ConvertActionSchema.safeParse(rawBody);
        if (!parsed.success) {
          return NextResponse.json({ success: false, message: "Invalid conversion payload." }, { status: 400 });
        }
        const res = await convertQuotationToInvoiceViaPlugin({ ...parsed.data, platform }, origin);
        return NextResponse.json(res, { status: res.success ? 200 : 404 });
      }
      case "create-slip": {
        const parsed = SlipActionSchema.safeParse(rawBody);
        if (!parsed.success) {
          return NextResponse.json({ success: false, message: "Invalid slip payload." }, { status: 400 });
        }
        const res = await createSlipViaPlugin({ ...parsed.data, platform }, origin);
        return NextResponse.json(res, { status: res.success ? 200 : 400 });
      }
      case "list-quotations": {
        const parsed = ListActionSchema.safeParse(rawBody);
        const quotations = await listQuotationsForPlugin(parsed.success ? parsed.data : {}, origin);
        return NextResponse.json({ success: true, count: quotations.length, quotations });
      }
      case "list-invoices": {
        const parsed = ListActionSchema.safeParse(rawBody);
        const invoices = await listInvoicesForPlugin(parsed.success ? parsed.data : {}, origin);
        return NextResponse.json({ success: true, count: invoices.length, invoices });
      }
      case "list-clients": {
        const parsed = ListActionSchema.safeParse(rawBody);
        const clients = await listClientsForPlugin(parsed.success ? parsed.data : {});
        return NextResponse.json({ success: true, count: clients.length, clients });
      }
      case "dashboard-summary": {
        const parsed = DashboardActionSchema.safeParse(rawBody);
        const period = parsed.success && parsed.data.periodMonths ? parsed.data.periodMonths : 12;
        const summary = await getDashboardSummaryForPlugin(period);
        return NextResponse.json({ success: true, ...summary });
      }
      default:
        return NextResponse.json({ success: false, message: `Unknown plugin tool: ${tool}` }, { status: 404 });
    }
  } catch (error) {
    console.error("[POST /api/plugin/actions Error]:", error);
    return NextResponse.json({ success: false, message: "Plugin action execution failed." }, { status: 500 });
  }
}
