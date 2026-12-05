import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Quotation | AL Jabal Technical Services",
  description: "Create a new quotation — add client details, items, tax, and terms for AL Jabal Technical Services.",
};

export default function AddQuotationLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
