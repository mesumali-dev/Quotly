import { NextRequest, NextResponse } from "next/server";
import { updateQuotation, deleteQuotation } from "@/lib/quotation/quotation-service";
import type { QuotationPayload } from "@/types/quotation";

interface Context {
  params: Promise<{ id: string }>;
}

// <======< PATCH /api/quotations/[id] - Update quotation >======>
export async function PATCH(req: NextRequest, { params }: Context) {
  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json({ success: false, message: "Quotation ID is required" }, { status: 400 });
    }

    const body = (await req.json()) as QuotationPayload;
    if (!body || !body.quotationNumber || !body.client?.name) {
      return NextResponse.json({ success: false, message: "Invalid payload for quotation update" }, { status: 400 });
    }

    const result = await updateQuotation(id, body);

    if (!result.success) {
      return NextResponse.json({ success: false, message: result.message || "Failed to update quotation" }, { status: 400 });
    }

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("[PATCH /api/quotations/[id] Error]:", error);
    return NextResponse.json({ success: false, message: "Failed to update quotation" }, { status: 500 });
  }
}

// <======< DELETE /api/quotations/[id] - Delete quotation >======>
export async function DELETE(_req: NextRequest, { params }: Context) {
  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json({ success: false, message: "Quotation ID is required" }, { status: 400 });
    }

    const result = await deleteQuotation(id);

    if (!result.success) {
      return NextResponse.json({ success: false, message: result.message || "Failed to delete quotation" }, { status: 400 });
    }

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("[DELETE /api/quotations/[id] Error]:", error);
    return NextResponse.json({ success: false, message: "Failed to delete quotation" }, { status: 500 });
  }
}
