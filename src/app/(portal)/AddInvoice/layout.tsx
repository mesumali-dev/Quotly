import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Invoice | Quotly",
  description: "Create a new invoice — add client details, items, tax, and terms for Quotly.",
};

export default function AddInvoiceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
