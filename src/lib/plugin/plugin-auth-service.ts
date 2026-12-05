import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { AuthInfo } from "@modelcontextprotocol/server";
import { sanityClient } from "@/sanity/lib/sanityClient";
import type {
  ConnectorActionResult,
  ConnectorKeyPublic,
  ConnectorKeyRecord,
  ConnectorPlatform,
  CreatedConnectorKeyResult,
  PluginActivityRecord,
  PluginResourceType,
} from "@/types/plugin";

const KEY_PREFIX = "qtly_";
const OAUTH_ACCESS_PREFIX = "qtly_oat_";
const OAUTH_REFRESH_PREFIX = "qtly_ort_";
const DEFAULT_SCOPES = ["quotations:write", "invoices:write", "slips:write", "clients:write", "dashboard:read"];
const PDF_TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7;
const OAUTH_CODE_TTL_SECONDS = 60 * 5;
const OAUTH_ACCESS_TTL_SECONDS = 60 * 60 * 24 * 30;
const OAUTH_REFRESH_TTL_SECONDS = 60 * 60 * 24 * 90;

export type PdfResourceType = "quotation" | "invoice" | "slip";

interface SignedOAuthCodePayload {
  kind: "oauth_code";
  clientId: string;
  redirectUri: string;
  codeChallenge?: string;
  codeChallengeMethod?: string;
  scope: string;
  platform: string;
  exp: number;
}

interface SignedOAuthTokenPayload {
  kind: "oauth_access" | "oauth_refresh";
  clientId: string;
  scope: string;
  platform: string;
  exp: number;
}

function getSigningSecret(): string {
  const configured = process.env.PLUGIN_SIGNING_SECRET || process.env.SANITY_API_TOKEN || process.env.ADMIN_PASSWORD;
  if (configured) return configured;
  return "quotly-local-dev-signing-secret";
}

function signJsonToken<T extends object>(prefix: string, payload: T): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = createHmac("sha256", getSigningSecret()).update(`${prefix}${encoded}`).digest("base64url");
  return `${prefix}${encoded}.${sig}`;
}

function verifyJsonToken<T extends { exp: number }>(token: string, prefix: string): T | null {
  if (!token.startsWith(prefix)) return null;
  const bodyAndSig = token.slice(prefix.length);
  const dotIndex = bodyAndSig.indexOf(".");
  if (dotIndex <= 0) return null;

  const encoded = bodyAndSig.slice(0, dotIndex);
  const providedSig = bodyAndSig.slice(dotIndex + 1);
  const expectedSig = createHmac("sha256", getSigningSecret()).update(`${prefix}${encoded}`).digest("base64url");

  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as T;
    if (!Number.isFinite(parsed.exp) || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function hashApiKey(rawKey: string): string {
  return createHash("sha256").update(rawKey).digest("hex");
}

function toPublicKey(record: ConnectorKeyRecord): ConnectorKeyPublic {
  return {
    _id: record._id,
    name: record.name,
    platform: record.platform,
    keyPrefix: record.keyPrefix,
    isActive: record.isActive,
    scopes: record.scopes || DEFAULT_SCOPES,
    createdAt: record.createdAt,
    lastUsedAt: record.lastUsedAt,
  };
}

// <======< Connector Key CRUD >======>
export async function listConnectorKeys(): Promise<ConnectorKeyPublic[]> {
  try {
    const records = await sanityClient.fetch<ConnectorKeyRecord[]>(
      `*[_type == "connectorKey"] | order(createdAt desc)`,
    );
    return (records || []).map(toPublicKey);
  } catch (error) {
    console.error("[plugin-auth] listConnectorKeys error:", error);
    return [];
  }
}

export async function generateConnectorKey(input: {
  name: string;
  platform: ConnectorPlatform;
  scopes?: string[];
}): Promise<CreatedConnectorKeyResult> {
  try {
    const cleanName = input.name.trim();
    if (!cleanName) {
      return { success: false, message: "Key name is required." };
    }

    const plainTextKey = `${KEY_PREFIX}${randomBytes(20).toString("hex")}`;
    const keyHash = hashApiKey(plainTextKey);
    const keyPrefix = `${plainTextKey.slice(0, 11)}...${plainTextKey.slice(-4)}`;
    const now = new Date().toISOString();

    const doc = {
      _type: "connectorKey" as const,
      name: cleanName,
      platform: input.platform,
      keyPrefix,
      keyHash,
      isActive: true,
      scopes: input.scopes && input.scopes.length > 0 ? input.scopes : DEFAULT_SCOPES,
      createdAt: now,
    };

    const created = (await sanityClient.create(doc)) as ConnectorKeyRecord;
    return {
      success: true,
      message: "Connector API key generated successfully.",
      data: toPublicKey(created),
      plainTextKey,
    };
  } catch (error) {
    console.error("[plugin-auth] generateConnectorKey error:", error);
    return { success: false, message: "Failed to generate connector API key." };
  }
}

export async function toggleConnectorKey(id: string, isActive: boolean): Promise<ConnectorActionResult> {
  try {
    if (!id) return { success: false, message: "Invalid connector key id." };
    await sanityClient.patch(id).set({ isActive }).commit();
    return {
      success: true,
      message: isActive ? "Connector key activated." : "Connector key paused.",
    };
  } catch (error) {
    console.error("[plugin-auth] toggleConnectorKey error:", error);
    return { success: false, message: "Failed to update connector key." };
  }
}

export async function deleteConnectorKey(id: string): Promise<ConnectorActionResult> {
  try {
    if (!id) return { success: false, message: "Invalid connector key id." };
    await sanityClient.delete(id);
    return { success: true, message: "Connector key revoked and deleted." };
  } catch (error) {
    console.error("[plugin-auth] deleteConnectorKey error:", error);
    return { success: false, message: "Failed to revoke connector key." };
  }
}

// <======< Bearer Token Verification for MCP & REST Plugin APIs >======>
export async function verifyConnectorBearerToken(bearerToken?: string): Promise<AuthInfo | undefined> {
  if (!bearerToken) return undefined;
  const trimmed = bearerToken.trim();
  if (!trimmed) return undefined;

  if (trimmed.startsWith(OAUTH_ACCESS_PREFIX)) {
    const oauthPayload = verifyJsonToken<SignedOAuthTokenPayload>(trimmed, OAUTH_ACCESS_PREFIX);
    if (!oauthPayload || oauthPayload.kind !== "oauth_access") return undefined;
    return {
      token: trimmed,
      clientId: oauthPayload.clientId,
      scopes: oauthPayload.scope.split(/\s+/).filter(Boolean),
      expiresAt: oauthPayload.exp,
      extra: { platform: oauthPayload.platform, keyName: "OAuth Connector" },
    };
  }

  const envKey = process.env.QUOTLY_MCP_API_KEY;
  if (envKey && envKey.length === trimmed.length) {
    const a = Buffer.from(envKey, "utf8");
    const b = Buffer.from(trimmed, "utf8");
    if (timingSafeEqual(a, b)) {
      return {
        token: trimmed,
        clientId: "env-static-key",
        scopes: DEFAULT_SCOPES,
        extra: { platform: "custom", keyName: "Environment API Key" },
      };
    }
  }

  try {
    const keyHash = hashApiKey(trimmed);
    const match = await sanityClient.fetch<ConnectorKeyRecord | null>(
      `*[_type == "connectorKey" && keyHash == $keyHash && isActive == true][0]`,
      { keyHash },
    );
    if (!match) return undefined;

    // Best-effort non-blocking lastUsedAt update
    sanityClient
      .patch(match._id)
      .set({ lastUsedAt: new Date().toISOString() })
      .commit()
      .catch((err) => console.error("[plugin-auth] failed updating lastUsedAt:", err));

    return {
      token: trimmed,
      clientId: match._id,
      scopes: match.scopes || DEFAULT_SCOPES,
      extra: {
        platform: match.platform,
        keyName: match.name,
      },
    };
  } catch (error) {
    console.error("[plugin-auth] verifyConnectorBearerToken error:", error);
    return undefined;
  }
}

// <======< Signed PDF Download Token Helpers >======>
export function createSignedPdfToken(resourceType: PdfResourceType, resourceId: string): string {
  const exp = Math.floor(Date.now() / 1000) + PDF_TOKEN_TTL_SECONDS;
  const payload = `${resourceType}:${resourceId}:${exp}`;
  const sig = createHmac("sha256", getSigningSecret()).update(payload).digest("base64url");
  return `${exp}.${sig}`;
}

export function verifySignedPdfToken(token: string, resourceType: PdfResourceType, resourceId: string): boolean {
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [expRaw, providedSig] = parts;
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) {
    return false;
  }

  const payload = `${resourceType}:${resourceId}:${expRaw}`;
  const expectedSig = createHmac("sha256", getSigningSecret()).update(payload).digest("base64url");

  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

// <======< AI Plugin Activity Logging >======>
export async function logPluginActivity(input: {
  toolName: string;
  platform: string;
  resourceType: PluginResourceType;
  resourceNumber?: string;
  resourceId?: string;
  summary: string;
  status: "success" | "error";
}): Promise<void> {
  try {
    await sanityClient.create({
      _type: "pluginActivity",
      ...input,
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[plugin-auth] logPluginActivity error:", error);
  }
}

export async function listPluginActivity(limit = 20): Promise<PluginActivityRecord[]> {
  try {
    const records = await sanityClient.fetch<PluginActivityRecord[]>(
      `*[_type == "pluginActivity"] | order(createdAt desc)[0...${Math.max(1, Math.min(limit, 100))}]`,
    );
    return records || [];
  } catch (error) {
    console.error("[plugin-auth] listPluginActivity error:", error);
    return [];
  }
}

// <======< MCP OAuth 2.1 (RFC 7591 + PKCE S256) Helpers >======>
export function detectOAuthPlatform(clientName?: string, redirectUri?: string): ConnectorPlatform {
  const hint = `${clientName || ""} ${redirectUri || ""}`.toLowerCase();
  if (hint.includes("openai") || hint.includes("chatgpt")) return "chatgpt";
  if (hint.includes("claude") || hint.includes("anthropic")) return "claude";
  if (hint.includes("gemini") || hint.includes("google")) return "gemini";
  if (hint.includes("cursor")) return "cursor";
  return "custom";
}

export function registerOAuthClient(input: {
  clientName?: string;
  redirectUris: string[];
  tokenEndpointAuthMethod?: string;
}) {
  const clientId = `qtly_client_${randomBytes(12).toString("hex")}`;
  const isPublicClient = input.tokenEndpointAuthMethod === "none";
  const clientSecret = isPublicClient ? undefined : `qtly_secret_${randomBytes(20).toString("hex")}`;

  return {
    client_id: clientId,
    ...(clientSecret ? { client_secret: clientSecret, client_secret_expires_at: 0 } : {}),
    client_id_issued_at: Math.floor(Date.now() / 1000),
    client_name: input.clientName || "AI Connector Client",
    redirect_uris: input.redirectUris,
    grant_types: ["authorization_code", "refresh_token"],
    response_types: ["code"],
    token_endpoint_auth_method: input.tokenEndpointAuthMethod || "client_secret_post",
    scope: DEFAULT_SCOPES.join(" "),
  };
}

export function createOAuthAuthorizationCode(input: {
  clientId: string;
  redirectUri: string;
  codeChallenge?: string;
  codeChallengeMethod?: string;
  scope?: string;
  platform?: string;
}): string {
  const payload: SignedOAuthCodePayload = {
    kind: "oauth_code",
    clientId: input.clientId,
    redirectUri: input.redirectUri,
    codeChallenge: input.codeChallenge,
    codeChallengeMethod: input.codeChallengeMethod,
    scope: input.scope?.trim() || DEFAULT_SCOPES.join(" "),
    platform: input.platform || detectOAuthPlatform(undefined, input.redirectUri),
    exp: Math.floor(Date.now() / 1000) + OAUTH_CODE_TTL_SECONDS,
  };
  return signJsonToken("qtly_code_", payload);
}

function issueOAuthTokenPair(clientId: string, scope: string, platform: string) {
  const now = Math.floor(Date.now() / 1000);
  const accessToken = signJsonToken<SignedOAuthTokenPayload>(OAUTH_ACCESS_PREFIX, {
    kind: "oauth_access",
    clientId,
    scope,
    platform,
    exp: now + OAUTH_ACCESS_TTL_SECONDS,
  });
  const refreshToken = signJsonToken<SignedOAuthTokenPayload>(OAUTH_REFRESH_PREFIX, {
    kind: "oauth_refresh",
    clientId,
    scope,
    platform,
    exp: now + OAUTH_REFRESH_TTL_SECONDS,
  });

  return {
    access_token: accessToken,
    token_type: "Bearer" as const,
    expires_in: OAUTH_ACCESS_TTL_SECONDS,
    refresh_token: refreshToken,
    scope,
  };
}

export function exchangeOAuthCodeForTokens(input: {
  code: string;
  redirectUri?: string;
  clientId?: string;
  codeVerifier?: string;
}) {
  const decoded = verifyJsonToken<SignedOAuthCodePayload>(input.code, "qtly_code_");
  if (!decoded || decoded.kind !== "oauth_code") {
    return { error: "invalid_grant", error_description: "Invalid or expired authorization code." } as const;
  }

  if (input.clientId && input.clientId !== decoded.clientId) {
    return { error: "invalid_grant", error_description: "Client ID mismatch." } as const;
  }

  if (input.redirectUri && input.redirectUri !== decoded.redirectUri) {
    return { error: "invalid_grant", error_description: "Redirect URI mismatch." } as const;
  }

  if (decoded.codeChallenge) {
    if (!input.codeVerifier) {
      return { error: "invalid_grant", error_description: "Missing PKCE code_verifier." } as const;
    }
    const method = (decoded.codeChallengeMethod || "S256").toUpperCase();
    const computedChallenge =
      method === "PLAIN"
        ? input.codeVerifier
        : createHash("sha256").update(input.codeVerifier).digest("base64url");

    const a = Buffer.from(computedChallenge, "utf8");
    const b = Buffer.from(decoded.codeChallenge, "utf8");
    if (a.length !== b.length || !timingSafeEqual(a, b)) {
      return { error: "invalid_grant", error_description: "Invalid PKCE code_verifier." } as const;
    }
  }

  return issueOAuthTokenPair(decoded.clientId, decoded.scope, decoded.platform);
}

export function exchangeOAuthRefreshToken(refreshToken: string) {
  const decoded = verifyJsonToken<SignedOAuthTokenPayload>(refreshToken, OAUTH_REFRESH_PREFIX);
  if (!decoded || decoded.kind !== "oauth_refresh") {
    return { error: "invalid_grant", error_description: "Invalid or expired refresh token." } as const;
  }
  return issueOAuthTokenPair(decoded.clientId, decoded.scope, decoded.platform);
}
