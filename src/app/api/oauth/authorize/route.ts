import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  createOAuthAuthorizationCode,
  detectOAuthPlatform,
  logPluginActivity,
} from "@/lib/plugin/plugin-auth-service";

const AuthorizeSchema = z.object({
  clientId: z.string().min(1),
  redirectUri: z.string().url(),
  state: z.string().optional(),
  codeChallenge: z.string().optional(),
  codeChallengeMethod: z.string().optional(),
  scope: z.string().optional(),
  username: z.string().optional(),
  password: z.string().optional(),
});

// <======< POST /api/oauth/authorize - Verify Admin & Issue Authorization Code >======>
export async function POST(req: NextRequest) {
  try {
    const rawBody: unknown = await req.json();
    const parsed = AuthorizeSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Invalid OAuth authorization request parameters." },
        { status: 400 },
      );
    }

    const { clientId, redirectUri, state, codeChallenge, codeChallengeMethod, scope, username, password } =
      parsed.data;

    const hasSession = req.cookies.get("session")?.value === "true";
    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;

    const credentialsValid =
      Boolean(username && password) && username === adminUsername && password === adminPassword;

    if (!hasSession && !credentialsValid) {
      return NextResponse.json(
        { success: false, message: "Invalid Quotly username or password." },
        { status: 401 },
      );
    }

    const platform = detectOAuthPlatform(clientId, redirectUri);
    const code = createOAuthAuthorizationCode({
      clientId,
      redirectUri,
      codeChallenge,
      codeChallengeMethod,
      scope,
      platform,
    });

    await logPluginActivity({
      toolName: "oauth_authorize",
      platform,
      resourceType: "dashboard",
      summary: `Authorized ${platform.toUpperCase()} MCP OAuth connection`,
      status: "success",
    });

    const targetUrl = new URL(redirectUri);
    targetUrl.searchParams.set("code", code);
    if (state) targetUrl.searchParams.set("state", state);

    const response = NextResponse.json({
      success: true,
      redirectUrl: targetUrl.toString(),
    });

    // Also set admin session cookie when verified via credentials
    if (!hasSession && credentialsValid) {
      response.cookies.set("session", "true", {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
      });
    }

    return response;
  } catch (error) {
    console.error("[POST /api/oauth/authorize Error]:", error);
    return NextResponse.json(
      { success: false, message: "Authorization failed." },
      { status: 500 },
    );
  }
}
