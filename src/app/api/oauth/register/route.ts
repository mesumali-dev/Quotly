import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { registerOAuthClient } from "@/lib/plugin/plugin-auth-service";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

const RegisterSchema = z.object({
  client_name: z.string().optional(),
  redirect_uris: z.array(z.string().url()).min(1),
  token_endpoint_auth_method: z.string().optional(),
});

// <======< POST /api/oauth/register - Dynamic Client Registration (RFC 7591) >======>
export async function POST(req: NextRequest) {
  try {
    const rawBody: unknown = await req.json();
    const parsed = RegisterSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "invalid_client_metadata", error_description: "redirect_uris is required." },
        { status: 400, headers: CORS_HEADERS },
      );
    }

    const client = registerOAuthClient({
      clientName: parsed.data.client_name,
      redirectUris: parsed.data.redirect_uris,
      tokenEndpointAuthMethod: parsed.data.token_endpoint_auth_method,
    });

    return NextResponse.json(client, { status: 201, headers: CORS_HEADERS });
  } catch (error) {
    console.error("[POST /api/oauth/register Error]:", error);
    return NextResponse.json(
      { error: "server_error", error_description: "Failed to register OAuth client." },
      { status: 500, headers: CORS_HEADERS },
    );
  }
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}
