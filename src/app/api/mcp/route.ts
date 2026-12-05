import { createMcpHandler, getPublicOrigin, withMcpAuth } from "mcp-handler";
import { QUOTLY_MCP_INSTRUCTIONS, registerQuotlyMcpTools } from "@/lib/plugin/mcp-server";
import { verifyConnectorBearerToken } from "@/lib/plugin/plugin-auth-service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, Mcp-Session-Id, Mcp-Protocol-Version",
};

function withCors(response: Response): Response {
  const headers = new Headers(response.headers);
  Object.entries(CORS_HEADERS).forEach(([key, value]) => {
    if (!headers.has(key)) headers.set(key, value);
  });
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

// <======< Authenticated Remote MCP Handler >======>
const authenticatedMcpHandler = withMcpAuth(
  async (req: Request) => {
    const origin = getPublicOrigin(req);
    const platform =
      typeof req.auth?.extra?.platform === "string" ? req.auth.extra.platform : "mcp";

    const handler = createMcpHandler(
      (server) => {
        registerQuotlyMcpTools(server, { origin, platform });
      },
      {
        serverInfo: {
          name: "Quotly AI Connector",
          version: "1.0.0",
        },
        instructions: QUOTLY_MCP_INSTRUCTIONS,
        capabilities: {
          tools: {},
        },
      },
    );

    const res = await handler(req);
    return withCors(res);
  },
  async (_req, bearerToken) => verifyConnectorBearerToken(bearerToken),
  {
    required: true,
    resourceMetadataPath: "/.well-known/oauth-protected-resource",
  },
);

export async function GET(req: Request) {
  return withCors(await authenticatedMcpHandler(req));
}

export async function POST(req: Request) {
  return withCors(await authenticatedMcpHandler(req));
}

export async function DELETE(req: Request) {
  return withCors(await authenticatedMcpHandler(req));
}

export function OPTIONS() {
  return new NextResponseLike();
}

class NextResponseLike extends Response {
  constructor() {
    super(null, { status: 204, headers: CORS_HEADERS });
  }
}
