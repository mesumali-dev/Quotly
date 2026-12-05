import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Client | Quotly",
  description: "Create a new client record — name, contact, address, and company type for Quotly.",
};

export default function AddClientLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
