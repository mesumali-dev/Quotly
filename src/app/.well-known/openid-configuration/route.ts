import { metadataCorsOptionsRequestHandler } from "mcp-handler";
import { createAuthorizationServerMetadataResponse } from "@/lib/plugin/oauth-metadata";

// <======< GET /.well-known/openid-configuration >======>
export async function GET(req: Request) {
  return createAuthorizationServerMetadataResponse(req);
}

export const OPTIONS = metadataCorsOptionsRequestHandler();
