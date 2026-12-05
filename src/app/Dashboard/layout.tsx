import type { Metadata } from "next";
import DashboardShell from "@/components/Dashboard/DashboardShell";

export const metadata: Metadata = {
  title: "Dashboard | Quotly",
  description: "Overview dashboard for Quotly — monitor quotations, invoices, payment slips, client activity, and performance at a glance.",
  keywords: ["Quotly", "Dashboard", "Quotations", "Invoices", "Payment Slips"],
  openGraph: {
    title: "Dashboard | Quotly",
    description: "Monitor your business performance — quotations, invoices, slips, and client activity — all in one place.",
    type: "website",
    siteName: "Quotly Portal",
  },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
