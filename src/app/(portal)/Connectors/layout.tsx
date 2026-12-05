import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Connectors | Quotly",
  description: "Connect ChatGPT, Claude, Gemini, and Cursor to Quotly via the universal MCP plugin server.",
};

export default function ConnectorsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
