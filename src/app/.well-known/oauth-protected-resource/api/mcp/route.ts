import {
  getPublicOrigin,
  metadataCorsOptionsRequestHandler,
  protectedResourceHandler,
} from "mcp-handler";

// <======< GET /.well-known/oauth-protected-resource/api/mcp (RFC 9728) >======>
export async function GET(req: Request) {
  const origin = getPublicOrigin(req).replace(/\/$/, "");
  return protectedResourceHandler({
    authServerUrls: [origin],
    resourceUrl: `${origin}/api/mcp`,
  })(req);
}

export const OPTIONS = metadataCorsOptionsRequestHandler();
