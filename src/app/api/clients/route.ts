import { NextRequest, NextResponse } from "next/server";
import { getClients } from "@/lib/client/client-service";

// <======< GET /api/clients - Fetch clients >======>
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limitParam = searchParams.get("limit");
    const search = searchParams.get("search") || undefined;

    const limit = limitParam ? parseInt(limitParam, 10) : undefined;

    const clients = await getClients({ limit, search });

    return NextResponse.json({
      success: true,
      data: clients,
      totalCount: clients.length,
    });
  } catch (error) {
    console.error("[GET /api/clients Error]:", error);
    return NextResponse.json({ success: false, message: "Failed to fetch clients" }, { status: 500 });
  }
}
