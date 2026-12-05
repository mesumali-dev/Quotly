import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Client | AL Jabal Technical Services",
  description: "Create a new client record — name, contact, address, and company type for AL Jabal Technical Services.",
};

export default function AddClientLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
