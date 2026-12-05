import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | AL Jabal Technical Services",
  description: "Define and manage reusable terms and conditions used in quotations and invoices for AL Jabal Technical Services.",
};

export default function TermsConditionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
