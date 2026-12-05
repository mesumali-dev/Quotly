import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Invoices | Quotly",
  description: "Browse, edit, delete, and convert invoices to payment slips for Quotly.",
};

export default function ManageInvoicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
