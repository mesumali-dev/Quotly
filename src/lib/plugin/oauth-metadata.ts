import { NextResponse } from "next/server";
import { getPublicOrigin } from "mcp-handler";

const METADATA_CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, Mcp-Protocol-Version",
};

export function createAuthorizationServerMetadataResponse(req: Request) {
  const origin = getPublicOrigin(req).replace(/\/$/, "");

  return NextResponse.json(
    {
      issuer: origin,
      authorization_endpoint: `${origin}/oauth/authorize`,
      token_endpoint: `${origin}/api/oauth/token`,
      registration_endpoint: `${origin}/api/oauth/register`,
      scopes_supported: [
        "quotations:write",
        "invoices:write",
        "slips:write",
        "clients:write",
        "dashboard:read",
      ],
      response_types_supported: ["code"],
      grant_types_supported: ["authorization_code", "refresh_token"],
      token_endpoint_auth_methods_supported: ["none", "client_secret_post", "client_secret_basic"],
      code_challenge_methods_supported: ["S256", "plain"],
    },
    { headers: METADATA_CORS },
  );
}
