import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Invoice | AL Jabal Technical Services",
  description: "Create a new invoice — add client details, items, tax, and terms for AL Jabal Technical Services.",
};

export default function AddInvoiceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
