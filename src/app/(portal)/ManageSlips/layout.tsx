import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Payment Slips | AL Jabal Technical Services",
  description: "Browse, edit, and delete payment slips for AL Jabal Technical Services.",
};

export default function ManageSlipsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
