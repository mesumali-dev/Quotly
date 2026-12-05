import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Quotation | Quotly",
  description: "Create a new quotation — add client details, items, tax, and terms for Quotly.",
};

export default function AddQuotationLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
