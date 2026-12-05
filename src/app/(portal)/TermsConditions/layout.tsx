import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Quotly",
  description: "Define and manage reusable terms and conditions used in quotations and invoices for Quotly.",
};

export default function TermsConditionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
