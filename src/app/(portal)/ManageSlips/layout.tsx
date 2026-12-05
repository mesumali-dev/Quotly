import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Payment Slips | Quotly",
  description: "Browse, edit, and delete payment slips for Quotly.",
};

export default function ManageSlipsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
