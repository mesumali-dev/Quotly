import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Quotations | AL Jabal Technical Services",
  description: "Browse, edit, delete, and convert quotations to invoices for AL Jabal Technical Services.",
};

export default function ManageQuotationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
