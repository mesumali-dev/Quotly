import { NextRequest, NextResponse } from "next/server";
import { getInvoices } from "@/lib/invoice/invoice-service";

// <======< GET /api/invoices - Fetch invoices >======>
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limitParam = searchParams.get("limit");
    const fromDate = searchParams.get("fromDate") || undefined;
    const toDate = searchParams.get("toDate") || undefined;
    const search = searchParams.get("search") || undefined;

    const limit = limitParam ? parseInt(limitParam, 10) : undefined;

    const invoices = await getInvoices({ limit, fromDate, toDate, search });

    return NextResponse.json({
      success: true,
      data: invoices,
      totalCount: invoices.length,
    });
  } catch (error) {
    console.error("[GET /api/invoices Error]:", error);
    return NextResponse.json({ success: false, message: "Failed to fetch invoices" }, { status: 500 });
  }
}
