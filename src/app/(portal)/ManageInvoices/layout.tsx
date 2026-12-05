import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Invoices | AL Jabal Technical Services",
  description: "Browse, edit, delete, and convert invoices to payment slips for AL Jabal Technical Services.",
};

export default function ManageInvoicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
