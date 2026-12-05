import { metadataCorsOptionsRequestHandler } from "mcp-handler";
import { createAuthorizationServerMetadataResponse } from "@/lib/plugin/oauth-metadata";

// <======< GET /.well-known/oauth-authorization-server (RFC 8414) >======>
export async function GET(req: Request) {
  return createAuthorizationServerMetadataResponse(req);
}

export const OPTIONS = metadataCorsOptionsRequestHandler();
