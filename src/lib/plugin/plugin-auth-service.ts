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
const DEFAULT_SCOPES = ["quotations:write", "invoices:write", "slips:write", "clients:write", "dashboard:read"];
const PDF_TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7;

export type PdfResourceType = "quotation" | "invoice" | "slip";

function getSigningSecret(): string {
  const configured = process.env.PLUGIN_SIGNING_SECRET || process.env.SANITY_API_TOKEN || process.env.ADMIN_PASSWORD;
  if (configured) return configured;
  return "quotly-local-dev-signing-secret";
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
