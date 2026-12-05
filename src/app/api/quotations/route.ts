import { NextRequest, NextResponse } from "next/server";
import { getQuotations, createQuotation } from "@/lib/quotation/quotation-service";
import type { QuotationPayload } from "@/types/quotation";

// <======< GET /api/quotations - Fetch quotations >======>
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limitParam = searchParams.get("limit");
    const fromDate = searchParams.get("fromDate") || undefined;
    const toDate = searchParams.get("toDate") || undefined;
    const search = searchParams.get("search") || undefined;

    const limit = limitParam ? parseInt(limitParam, 10) : undefined;

    const quotations = await getQuotations({ limit, fromDate, toDate, search });

    return NextResponse.json({
      success: true,
      data: quotations,
      totalCount: quotations.length,
    });
  } catch (error) {
    console.error("[GET /api/quotations Error]:", error);
    return NextResponse.json({ success: false, message: "Failed to fetch quotations" }, { status: 500 });
  }
}

// <======< POST /api/quotations - Create a quotation >======>
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as QuotationPayload;

    if (!body || !body.quotationNumber || !body.client?.name) {
      return NextResponse.json({ success: false, message: "Invalid payload: quotationNumber and client name are required" }, { status: 400 });
    }

    const result = await createQuotation(body);

    if (!result.success) {
      return NextResponse.json({ success: false, message: result.message || "Failed to create quotation" }, { status: 400 });
    }

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("[POST /api/quotations Error]:", error);
    return NextResponse.json({ success: false, message: "Failed to create quotation" }, { status: 500 });
  }
}
