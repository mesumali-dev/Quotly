import { NextRequest, NextResponse } from "next/server";
import { convertQuotationToInvoice } from "@/lib/quotation/quotation-service";

interface Context {
  params: Promise<{ id: string }>;
}

// <======< POST /api/quotations/[id]/convert-to-invoice - Convert quotation to invoice >======>
export async function POST(_req: NextRequest, { params }: Context) {
  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json({ success: false, message: "Quotation ID is required" }, { status: 400 });
    }

    const result = await convertQuotationToInvoice(id);

    if (!result.success) {
      return NextResponse.json({ success: false, message: result.message || "Failed to convert quotation to invoice" }, { status: 400 });
    }

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("[POST /api/quotations/[id]/convert-to-invoice Error]:", error);
    return NextResponse.json({ success: false, message: "Error converting quotation to invoice" }, { status: 500 });
  }
}
