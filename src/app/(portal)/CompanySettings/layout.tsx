import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Company Settings | AL Jabal Technical Services",
  description: "Manage organization profile, contact information, and business details for AL Jabal Technical Services.",
};

export default function CompanySettingsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}