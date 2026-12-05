export type ConnectorPlatform = "chatgpt" | "claude" | "gemini" | "cursor" | "custom";

export interface ConnectorKeyRecord {
  _id: string;
  name: string;
  platform: ConnectorPlatform;
  keyPrefix: string;
  keyHash: string;
  isActive: boolean;
  scopes: string[];
  createdAt: string;
  lastUsedAt?: string;
}

export interface ConnectorKeyPublic {
  _id: string;
  name: string;
  platform: ConnectorPlatform;
  keyPrefix: string;
  isActive: boolean;
  scopes: string[];
  createdAt: string;
  lastUsedAt?: string;
}

export type PluginResourceType = "quotation" | "invoice" | "slip" | "client" | "dashboard";

export interface PluginActivityRecord {
  _id: string;
  toolName: string;
  platform: string;
  resourceType: PluginResourceType;
  resourceNumber?: string;
  resourceId?: string;
  summary: string;
  status: "success" | "error";
  createdAt: string;
}

export interface CreatedConnectorKeyResult {
  success: boolean;
  message: string;
  data?: ConnectorKeyPublic;
  plainTextKey?: string;
}

export interface ConnectorActionResult {
  success: boolean;
  message: string;
}
