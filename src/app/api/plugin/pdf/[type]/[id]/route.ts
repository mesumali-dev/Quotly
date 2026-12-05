import { NextRequest, NextResponse } from "next/server";
import { renderResourcePdfBuffer } from "@/lib/plugin/pdf-service";
import {
  verifyConnectorBearerToken,
  verifySignedPdfToken,
  type PdfResourceType,
} from "@/lib/plugin/plugin-auth-service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_TYPES: readonly PdfResourceType[] = ["quotation", "invoice", "slip"];

function isPdfResourceType(value: string): value is PdfResourceType {
  return (ALLOWED_TYPES as readonly string[]).includes(value);
}

// <======< GET /api/plugin/pdf/[type]/[id] - Download signed PDF >======>
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ type: string; id: string }> },
) {
  try {
    const { type, id } = await context.params;

    if (!isPdfResourceType(type) || !id) {
      return NextResponse.json({ success: false, message: "Invalid PDF resource request." }, { status: 400 });
    }

    const tokenParam = req.nextUrl.searchParams.get("token");
    const authHeader = req.headers.get("authorization");
    const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7).trim() : undefined;
    const hasSession = req.cookies.get("session")?.value === "true";

    const hasSignedToken = tokenParam ? verifySignedPdfToken(tokenParam, type, id) : false;
    const hasBearerAuth = bearerToken ? Boolean(await verifyConnectorBearerToken(bearerToken)) : false;

    if (!hasSignedToken && !hasBearerAuth && !hasSession) {
      return NextResponse.json({ success: false, message: "Unauthorized PDF access." }, { status: 401 });
    }

    const rendered = await renderResourcePdfBuffer(type, id);
    if (!rendered) {
      return NextResponse.json({ success: false, message: "Document not found." }, { status: 404 });
    }

    const safeFileName = rendered.fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
    const body = new Uint8Array(rendered.buffer);

    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${safeFileName}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("[GET /api/plugin/pdf Error]:", error);
    return NextResponse.json({ success: false, message: "Failed to generate PDF." }, { status: 500 });
  }
}
