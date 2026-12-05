import { NextRequest, NextResponse } from "next/server";
import { getPurchaseOrders } from "@/lib/purchaseOrder/purchase-order-service";
import type { PurchaseOrderStatus } from "@/types/purchaseOrderTypes";

// <======< GET /api/purchase-orders - Fetch purchase orders >======>
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limitParam = searchParams.get("limit");
    const fromDate = searchParams.get("fromDate") || undefined;
    const toDate = searchParams.get("toDate") || undefined;
    const search = searchParams.get("search") || undefined;
    const statusParam = searchParams.get("status") || undefined;

    const limit = limitParam ? parseInt(limitParam, 10) : undefined;
    const status = statusParam as PurchaseOrderStatus | undefined;

    const purchaseOrders = await getPurchaseOrders({ limit, fromDate, toDate, search, status });

    return NextResponse.json({
      success: true,
      data: purchaseOrders,
      totalCount: purchaseOrders.length,
    });
  } catch (error) {
    console.error("[GET /api/purchase-orders Error]:", error);
    return NextResponse.json({ success: false, message: "Failed to fetch purchase orders" }, { status: 500 });
  }
}
