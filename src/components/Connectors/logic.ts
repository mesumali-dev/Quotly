"use client";

import { useState } from "react";
import {
  createConnectorKeyAction,
  refreshConnectorsDataAction,
  revokeConnectorKeyAction,
  toggleConnectorKeyAction,
} from "@/app/actions/connectors";
import type { ConnectorKeyPublic, ConnectorPlatform, PluginActivityRecord } from "@/types/plugin";

export interface PlatformGuide {
  id: ConnectorPlatform;
  title: string;
  subtitle: string;
  protocol: string;
  badgeText: string;
  steps: string[];
  samplePrompt: string;
}

export const PLATFORM_GUIDES: PlatformGuide[] = [
  {
    id: "claude",
    title: "Claude",
    subtitle: "Claude Connectors (OAuth 2.1) & Claude Desktop",
    protocol: "Remote MCP + OAuth 2.1",
    badgeText: "OAuth + MCP",
    steps: [
      "Open Claude -> Settings -> Connectors -> Add Custom Connector.",
      "Paste the Universal MCP URL (/api/mcp) and click Connect — sign in on the Quotly Authorize popup.",
      "Ask Claude to create a quotation or invoice and click the returned PDF link.",
    ],
    samplePrompt:
      'Create a quotation in Quotly for "Ali Traders" with E-commerce Website (120,000 PKR) and Logo Design (25,000 PKR), apply 5% VAT, and give me the PDF download link.',
  },
  {
    id: "chatgpt",
    title: "ChatGPT",
    subtitle: "ChatGPT MCP Connectors (OAuth) & Custom GPT Actions",
    protocol: "MCP OAuth 2.1 + OpenAPI 3.1",
    badgeText: "OAuth + MCP",
    steps: [
      "In ChatGPT Plugins / Apps modal: enter Name 'Quotly', upload plugin-icon.png (256x256 PNG), paste the Universal MCP URL (/api/mcp), and select Authentication = OAuth.",
      "Click Create / Connect — sign in on the Quotly Authorize popup to finish OAuth setup automatically.",
      "Prompt ChatGPT to draft quotations, convert quotes to invoices, or send you PDF download links.",
    ],
    samplePrompt:
      "Create an invoice in Quotly for Metro Builders for Cloud Hosting (35,000 PKR x 2) and send me the PDF download link.",
  },
  {
    id: "gemini",
    title: "Google Gemini",
    subtitle: "Gemini MCP Extensions & Agent Workflows",
    protocol: "Remote MCP (Stateless HTTP)",
    badgeText: "MCP Standard",
    steps: [
      "Configure a custom MCP tool server in your Gemini client / extension.",
      "Set URL to your Quotly /api/mcp endpoint with Authorization: Bearer <API_KEY> header.",
      "Run natural-language prompts to search clients, create invoices, or download PDFs.",
    ],
    samplePrompt:
      "Check my Quotly dashboard summary for the last 6 months and list pending invoices.",
  },
  {
    id: "cursor",
    title: "Cursor / Antigravity",
    subtitle: "IDE & Developer AI Assistants",
    protocol: "MCP Config JSON",
    badgeText: "MCP JSON",
    steps: [
      "Copy the MCP config JSON snippet below into your IDE MCP settings.",
      "Replace YOUR_QUOTLY_API_KEY with a key generated below.",
      "Call any Quotly billing tool directly from your IDE chat.",
    ],
    samplePrompt:
      "Convert quotation QUO-0001 to an invoice in Quotly and return the PDF download link.",
  },
];

// <======< Custom Hook for Connectors Hub State & Handlers >======>
export function useConnectorsHub(initial: {
  initialKeys: ConnectorKeyPublic[];
  initialActivities: PluginActivityRecord[];
  initialOrigin: string;
}) {
  const [keys, setKeys] = useState<ConnectorKeyPublic[]>(initial.initialKeys);
  const [activities, setActivities] = useState<PluginActivityRecord[]>(initial.initialActivities);
  const [selectedPlatform, setSelectedPlatform] = useState<ConnectorPlatform>("claude");
  const [newKeyPlatform, setNewKeyPlatform] = useState<ConnectorPlatform>("claude");
  const [newKeyName, setNewKeyName] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [newlyGeneratedKey, setNewlyGeneratedKey] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ConnectorKeyPublic | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [busyKeyId, setBusyKeyId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const origin = initial.initialOrigin.replace(/\/$/, "");
  const mcpEndpointUrl = `${origin}/api/mcp`;
  const openApiSchemaUrl = `${origin}/api/plugin/openapi.json`;
  const pluginIconUrl = `${origin}/plugin-icon.png`;

  const mcpJsonConfig = JSON.stringify(
    {
      mcpServers: {
        quotly: {
          url: mcpEndpointUrl,
          headers: {
            Authorization: `Bearer ${newlyGeneratedKey || "YOUR_QUOTLY_API_KEY"}`,
          },
        },
      },
    },
    null,
    2,
  );

  const activeGuide =
    PLATFORM_GUIDES.find((g) => g.id === selectedPlatform) || PLATFORM_GUIDES[0];

  const copyText = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setErrorMessage("Failed to copy to clipboard.");
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      const res = await refreshConnectorsDataAction();
      if (res.success) {
        setKeys(res.keys);
        setActivities(res.activities);
      }
    } catch {
      setErrorMessage("Failed to refresh connector status.");
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleCreateKey = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newKeyName.trim();
    if (!trimmed) {
      setErrorMessage("Please enter a name for this connector key.");
      return;
    }

    setIsCreating(true);
    setErrorMessage(null);
    try {
      const res = await createConnectorKeyAction({
        name: trimmed,
        platform: newKeyPlatform,
      });

      if (!res.success || !res.data) {
        setErrorMessage(res.message || "Failed to create API key.");
        return;
      }

      const createdKey = res.data;
      setKeys((prev) => [createdKey, ...prev]);
      setNewlyGeneratedKey(res.plainTextKey ?? null);
      setNewKeyName("");
    } catch {
      setErrorMessage("Failed to create connector API key.");
    } finally {
      setIsCreating(false);
    }
  };

  const handleToggleKey = async (item: ConnectorKeyPublic) => {
    setBusyKeyId(item._id);
    try {
      const nextActive = !item.isActive;
      const res = await toggleConnectorKeyAction(item._id, nextActive);
      if (res.success) {
        setKeys((prev) =>
          prev.map((k) => (k._id === item._id ? { ...k, isActive: nextActive } : k)),
        );
      } else {
        setErrorMessage(res.message);
      }
    } catch {
      setErrorMessage("Failed to update connector key status.");
    } finally {
      setBusyKeyId(null);
    }
  };

  const handleConfirmRevoke = async () => {
    if (!deleteTarget) return;
    const targetId = deleteTarget._id;
    setDeleteTarget(null);
    setBusyKeyId(targetId);
    try {
      const res = await revokeConnectorKeyAction(targetId);
      if (res.success) {
        setKeys((prev) => prev.filter((k) => k._id !== targetId));
      } else {
        setErrorMessage(res.message);
      }
    } catch {
      setErrorMessage("Failed to revoke connector key.");
    } finally {
      setBusyKeyId(null);
    }
  };

  return {
    keys,
    activities,
    selectedPlatform,
    setSelectedPlatform,
    newKeyPlatform,
    setNewKeyPlatform,
    newKeyName,
    setNewKeyName,
    isCreating,
    newlyGeneratedKey,
    dismissGeneratedKey: () => setNewlyGeneratedKey(null),
    copiedId,
    copyText,
    deleteTarget,
    setDeleteTarget,
    handleConfirmRevoke,
    isRefreshing,
    handleRefresh,
    busyKeyId,
    errorMessage,
    setErrorMessage,
    mcpEndpointUrl,
    openApiSchemaUrl,
    pluginIconUrl,
    mcpJsonConfig,
    activeGuide,
    handleCreateKey,
    handleToggleKey,
  };
}
