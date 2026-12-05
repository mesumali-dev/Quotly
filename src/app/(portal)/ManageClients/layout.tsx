import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Clients | Quotly",
  description: "Browse, edit, and delete client records for Quotly.",
};

export default function ManageClientsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
