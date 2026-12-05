import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Quotations | Quotly",
  description: "Browse, edit, delete, and convert quotations to invoices for Quotly.",
};

export default function ManageQuotationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
