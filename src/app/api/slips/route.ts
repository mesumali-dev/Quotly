import { NextRequest, NextResponse } from "next/server";
import { getSlips } from "@/lib/slip/slip-service";

// <======< GET /api/slips - Fetch slips >======>
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limitParam = searchParams.get("limit");
    const fromDate = searchParams.get("fromDate") || undefined;
    const toDate = searchParams.get("toDate") || undefined;
    const search = searchParams.get("search") || undefined;

    const limit = limitParam ? parseInt(limitParam, 10) : undefined;

    const slips = await getSlips({ limit, fromDate, toDate, search });

    return NextResponse.json({
      success: true,
      data: slips,
      totalCount: slips.length,
    });
  } catch (error) {
    console.error("[GET /api/slips Error]:", error);
    return NextResponse.json({ success: false, message: "Failed to fetch slips" }, { status: 500 });
  }
}
