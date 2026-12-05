import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Clients | AL Jabal Technical Services",
  description: "Browse, edit, and delete client records for AL Jabal Technical Services.",
};

export default function ManageClientsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
