import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Company Settings | Quotly",
  description: "Manage organization profile, contact information, and business details for Quotly.",
};

export default function CompanySettingsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}