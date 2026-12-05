import { NextRequest, NextResponse } from "next/server";
import {
  exchangeOAuthCodeForTokens,
  exchangeOAuthRefreshToken,
} from "@/lib/plugin/plugin-auth-service";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

function decodeBasicAuthClientId(req: NextRequest): string | undefined {
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Basic ")) return undefined;
  try {
    const decoded = Buffer.from(authHeader.slice(6).trim(), "base64").toString("utf8");
    const colon = decoded.indexOf(":");
    return colon > 0 ? decodeURIComponent(decoded.slice(0, colon)) : undefined;
  } catch {
    return undefined;
  }
}

async function parseTokenBody(req: NextRequest): Promise<Record<string, string>> {
  const contentType = req.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    const json = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(json)) {
      if (typeof v === "string") out[k] = v;
    }
    return out;
  }

  const text = await req.text();
  const params = new URLSearchParams(text);
  const out: Record<string, string> = {};
  params.forEach((value, key) => {
    out[key] = value;
  });
  return out;
}

// <======< POST /api/oauth/token - Exchange Auth Code or Refresh Token >======>
export async function POST(req: NextRequest) {
  try {
    const params = await parseTokenBody(req);
    const grantType = params.grant_type;
    const clientId = params.client_id || decodeBasicAuthClientId(req);

    if (grantType === "authorization_code") {
      if (!params.code) {
        return NextResponse.json(
          { error: "invalid_request", error_description: "Missing code." },
          { status: 400, headers: CORS_HEADERS },
        );
      }

      const result = exchangeOAuthCodeForTokens({
        code: params.code,
        redirectUri: params.redirect_uri,
        clientId,
        codeVerifier: params.code_verifier,
      });

      if ("error" in result) {
        return NextResponse.json(result, { status: 400, headers: CORS_HEADERS });
      }
      return NextResponse.json(result, { status: 200, headers: CORS_HEADERS });
    }

    if (grantType === "refresh_token") {
      if (!params.refresh_token) {
        return NextResponse.json(
          { error: "invalid_request", error_description: "Missing refresh_token." },
          { status: 400, headers: CORS_HEADERS },
        );
      }

      const result = exchangeOAuthRefreshToken(params.refresh_token);
      if ("error" in result) {
        return NextResponse.json(result, { status: 400, headers: CORS_HEADERS });
      }
      return NextResponse.json(result, { status: 200, headers: CORS_HEADERS });
    }

    return NextResponse.json(
      { error: "unsupported_grant_type", error_description: "Supported: authorization_code, refresh_token." },
      { status: 400, headers: CORS_HEADERS },
    );
  } catch (error) {
    console.error("[POST /api/oauth/token Error]:", error);
    return NextResponse.json(
      { error: "server_error", error_description: "Token exchange failed." },
      { status: 500, headers: CORS_HEADERS },
    );
  }
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}
