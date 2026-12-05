"use client";

import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  DeleteDialog,
  ErrorDialog,
  InputField,
  KeyIcon,
  PlugIcon,
  RefreshIcon,
  SelectField,
  TrashIcon,
} from "@/components/common/ui";
import type { ConnectorKeyPublic, ConnectorPlatform, PluginActivityRecord } from "@/types/plugin";
import { PLATFORM_GUIDES, useConnectorsHub } from "./logic";

interface ConnectorsHubProps {
  initialKeys: ConnectorKeyPublic[];
  initialActivities: PluginActivityRecord[];
  initialOrigin: string;
}

const PLATFORM_LABELS: Record<ConnectorPlatform, string> = {
  claude: "Claude",
  chatgpt: "ChatGPT",
  gemini: "Gemini",
  cursor: "Cursor / IDE",
  custom: "Custom MCP",
};

export default function ConnectorsHub({ initialKeys, initialActivities, initialOrigin }: ConnectorsHubProps) {
  const {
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
    dismissGeneratedKey,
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
  } = useConnectorsHub({ initialKeys, initialActivities, initialOrigin });

  return (
    <div className="space-y-6">
      {/* Endpoints Overview Bar */}
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#F95F07]/10 border border-[#F95F07]/15 flex items-center justify-center shrink-0">
              <PlugIcon size={18} className="text-[#F95F07]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#050403] tracking-wide">
                Universal MCP &amp; AI Endpoints
              </h3>
              <p className="text-xs text-gray-500">
                Connect ChatGPT, Claude, Gemini, or Cursor directly to Quotly billing &amp; PDF exports.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={pluginIconUrl}
              download="quotly-plugin-icon.png"
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 bg-[#050403] hover:bg-[#1f1d1b] text-white px-4 py-2 rounded-lg text-xs font-semibold transition-all"
            >
              Download PNG Icon (256x256)
            </a>
            <button
              type="button"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 bg-[#F95F07]/10 hover:bg-[#F95F07]/15 text-[#F95F07] px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshIcon size={13} className={`shrink-0 ${isRefreshing ? "animate-spin" : ""}`} />
              {isRefreshing ? "Refreshing..." : "Refresh"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* MCP Endpoint */}
          <div className="rounded-xl border border-gray-200/80 bg-gray-50/60 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#050403] uppercase tracking-wider">
                Universal MCP Server URL
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F95F07]/10 text-[#F95F07] px-2 py-0.5 rounded-full">
                Claude / ChatGPT / Gemini
              </span>
            </div>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-xs font-mono text-[#050403] bg-white border border-gray-200 rounded-lg px-3 py-2 truncate">
                {mcpEndpointUrl}
              </code>
              <button
                type="button"
                onClick={() => copyText("mcp-url", mcpEndpointUrl)}
                className="px-3 py-2 rounded-lg bg-[#050403] text-white hover:bg-[#F95F07] transition-colors text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                {copiedId === "mcp-url" ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                {copiedId === "mcp-url" ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          {/* OpenAPI Schema URL */}
          <div className="rounded-xl border border-gray-200/80 bg-gray-50/60 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#050403] uppercase tracking-wider">
                OpenAPI 3.1 Schema URL
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-200/70 text-[#050403] px-2 py-0.5 rounded-full">
                Custom GPT Actions
              </span>
            </div>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-xs font-mono text-[#050403] bg-white border border-gray-200 rounded-lg px-3 py-2 truncate">
                {openApiSchemaUrl}
              </code>
              <button
                type="button"
                onClick={() => copyText("openapi-url", openApiSchemaUrl)}
                className="px-3 py-2 rounded-lg bg-[#050403] text-white hover:bg-[#F95F07] transition-colors text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                {copiedId === "openapi-url" ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                {copiedId === "openapi-url" ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* One-time Secret Key Banner */}
      {newlyGeneratedKey && (
        <div className="bg-[#FFF5EF] border border-[#F95F07]/30 rounded-xl p-5 space-y-3 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h4 className="text-sm font-bold text-[#050403]">
                Save Your New Connector API Key
              </h4>
              <p className="text-xs text-gray-600 mt-0.5">
                Copy this Bearer key now. For security, it will not be displayed again.
              </p>
            </div>
            <button
              type="button"
              onClick={dismissGeneratedKey}
              className="text-gray-400 hover:text-[#050403] transition-colors cursor-pointer p-1"
              aria-label="Dismiss secret key banner"
            >
              <CloseIcon size={16} />
            </button>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <code className="flex-1 text-xs font-mono font-semibold text-[#050403] bg-white border border-[#F95F07]/25 rounded-lg px-3 py-2.5 break-all">
              {newlyGeneratedKey}
            </code>
            <button
              type="button"
              onClick={() => copyText("new-secret-key", newlyGeneratedKey)}
              className="px-4 py-2.5 rounded-lg bg-[#F95F07] hover:bg-[#e05506] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors"
            >
              {copiedId === "new-secret-key" ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
              {copiedId === "new-secret-key" ? "Copied Key" : "Copy Key"}
            </button>
          </div>
        </div>
      )}

      {/* AI Platforms & Setup Guide */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Platform Selector Cards */}
        <div className="xl:col-span-5 space-y-3">
          {PLATFORM_GUIDES.map((guide) => {
            const isSelected = selectedPlatform === guide.id;
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => setSelectedPlatform(guide.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-white border-[#F95F07] shadow-[0_8px_30px_rgba(249,95,7,0.08)]"
                    : "bg-white border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:border-[#F95F07]/40"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-[#050403]">{guide.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{guide.subtitle}</p>
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0 ${
                      isSelected
                        ? "bg-[#F95F07] text-white"
                        : "bg-[#F95F07]/10 text-[#F95F07]"
                    }`}
                  >
                    {guide.badgeText}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-gray-400 mt-2">{guide.protocol}</p>
              </button>
            );
          })}
        </div>

        {/* Active Setup Instructions */}
        <div className="xl:col-span-7 bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div>
              <h4 className="text-base font-bold text-[#050403]">
                Connect {activeGuide.title} to Quotly
              </h4>
              <p className="text-xs text-gray-500 mt-0.5">{activeGuide.protocol}</p>
            </div>
            <span className="text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full">
              Ready
            </span>
          </div>

          <ol className="space-y-2.5">
            {activeGuide.steps.map((step, idx) => (
              <li key={step} className="flex items-start gap-3 text-xs text-gray-700 leading-relaxed">
                <span className="w-5 h-5 rounded-full bg-[#F95F07]/10 text-[#F95F07] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#050403]">Example Prompt</span>
              <button
                type="button"
                onClick={() => copyText("sample-prompt", activeGuide.samplePrompt)}
                className="text-xs font-semibold text-[#F95F07] hover:underline flex items-center gap-1 cursor-pointer"
              >
                {copiedId === "sample-prompt" ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                {copiedId === "sample-prompt" ? "Copied" : "Copy Prompt"}
              </button>
            </div>
            <p className="text-xs text-gray-700 bg-gray-50 border border-gray-200/80 rounded-lg p-3 leading-relaxed">
              &ldquo;{activeGuide.samplePrompt}&rdquo;
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#050403]">MCP Config JSON</span>
              <button
                type="button"
                onClick={() => copyText("mcp-json", mcpJsonConfig)}
                className="text-xs font-semibold text-[#F95F07] hover:underline flex items-center gap-1 cursor-pointer"
              >
                {copiedId === "mcp-json" ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                {copiedId === "mcp-json" ? "Copied JSON" : "Copy JSON"}
              </button>
            </div>
            <pre className="text-[11px] font-mono bg-[#050403] text-gray-100 rounded-lg p-3.5 overflow-x-auto leading-relaxed">
              {mcpJsonConfig}
            </pre>
          </div>
        </div>
      </div>

      {/* API Keys Generator & Table */}
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg bg-[#F95F07]/10 border border-[#F95F07]/15 flex items-center justify-center shrink-0">
            <KeyIcon size={16} className="text-[#F95F07]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#050403]">Connector API Keys</h3>
            <p className="text-xs text-gray-500">
              Generate separate Bearer keys for Claude, ChatGPT, Gemini, or your IDE.
            </p>
          </div>
        </div>

        <form onSubmit={handleCreateKey} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5 space-y-2">
            <label htmlFor="connectorKeyName" className="block text-xs font-semibold text-[#050403]">
              Connection Name
            </label>
            <InputField
              id="connectorKeyName"
              placeholder="e.g., My Claude Connector"
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
              focusColor="orange"
            />
          </div>
          <div className="md:col-span-4 space-y-2">
            <label htmlFor="connectorPlatform" className="block text-xs font-semibold text-[#050403]">
              Platform
            </label>
            <SelectField
              id="connectorPlatform"
              value={newKeyPlatform}
              onChange={(e) => setNewKeyPlatform(e.target.value as ConnectorPlatform)}
              options={[
                { value: "claude", label: "Claude" },
                { value: "chatgpt", label: "ChatGPT" },
                { value: "gemini", label: "Google Gemini" },
                { value: "cursor", label: "Cursor / Antigravity" },
                { value: "custom", label: "Custom MCP Client" },
              ]}
              focusColor="orange"
            />
          </div>
          <div className="md:col-span-3">
            <button
              type="submit"
              disabled={isCreating}
              className="w-full py-2.5 px-4 rounded-lg bg-[#F95F07] hover:bg-[#e05506] text-white text-xs font-semibold tracking-wider shadow-[0_4px_14px_rgba(249,95,7,0.22)] transition-all cursor-pointer disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none"
            >
              {isCreating ? "Generating..." : "Generate API Key"}
            </button>
          </div>
        </form>

        <div className="overflow-x-auto border border-gray-100 rounded-xl">
          <table className="min-w-160 w-full bg-white">
            <thead>
              <tr className="bg-gray-50/70 text-[#050403] text-xs font-semibold border-b border-gray-100">
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Platform</th>
                <th className="py-3 px-4 text-left">Key Prefix</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-left">Last Used</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {keys.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-xs text-gray-400 font-medium">
                    No connector API keys yet. Generate one above to connect ChatGPT, Claude, or Gemini.
                  </td>
                </tr>
              ) : (
                keys.map((item) => (
                  <tr key={item._id} className="border-b border-gray-100 last:border-0 text-xs text-[#050403]">
                    <td className="py-3 px-4 font-semibold">{item.name}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded bg-gray-100 text-[#050403] font-medium text-[11px]">
                        {PLATFORM_LABELS[item.platform] || item.platform}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-gray-600">{item.keyPrefix}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          item.isActive
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {item.isActive ? "Active" : "Paused"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-500">
                      {item.lastUsedAt ? new Date(item.lastUsedAt).toLocaleString() : "Never"}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          type="button"
                          disabled={busyKeyId === item._id}
                          onClick={() => handleToggleKey(item)}
                          className="text-xs font-semibold text-[#F95F07] hover:underline cursor-pointer disabled:opacity-50"
                        >
                          {item.isActive ? "Pause" : "Activate"}
                        </button>
                        <button
                          type="button"
                          disabled={busyKeyId === item._id}
                          onClick={() => setDeleteTarget(item)}
                          title="Revoke Key"
                          className="text-red-500 hover:text-red-600 cursor-pointer disabled:opacity-50"
                        >
                          <TrashIcon size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent AI Plugin Activity */}
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <h3 className="text-base font-bold text-[#050403]">Recent AI Plugin Activity</h3>
          <span className="text-xs font-semibold text-[#F95F07] bg-[#F95F07]/10 px-2.5 py-1 rounded-full">
            {activities.length} Events
          </span>
        </div>

        {activities.length === 0 ? (
          <p className="text-xs text-gray-400 text-center py-6">
            No AI connector calls logged yet. Once Claude, ChatGPT, or Gemini creates a quotation or invoice, it appears here.
          </p>
        ) : (
          <div className="space-y-2.5">
            {activities.map((activity) => (
              <div
                key={activity._id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-lg border border-gray-100 bg-gray-50/50"
              >
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F95F07]/10 text-[#F95F07] px-2 py-0.5 rounded">
                      {activity.toolName}
                    </span>
                    {activity.resourceNumber && (
                      <span className="text-xs font-bold text-[#050403]">{activity.resourceNumber}</span>
                    )}
                    <span className="text-[11px] text-gray-400 capitalize">{activity.platform}</span>
                  </div>
                  <p className="text-xs text-gray-700">{activity.summary}</p>
                </div>
                <span className="text-[11px] text-gray-400 shrink-0">
                  {new Date(activity.createdAt).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {deleteTarget && (
        <DeleteDialog
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleConfirmRevoke}
          title="Revoke Connector Key"
          message="Are you sure you want to revoke"
          highlightText={`${deleteTarget.name}?`}
          subMessage="Connected AI assistants using this key will immediately lose access."
        />
      )}

      {errorMessage && (
        <ErrorDialog
          title="Connector Error"
          message={errorMessage}
          onClose={() => setErrorMessage(null)}
        />
      )}
    </div>
  );
}
