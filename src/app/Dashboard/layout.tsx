import type { Metadata } from "next";
import DashboardShell from "@/components/Dashboard/DashboardShell";

export const metadata: Metadata = {
  title: "Dashboard | AL Jabal Technical Services",
  description: "Overview dashboard for AL Jabal Technical Services — monitor quotations, invoices, payment slips, client activity, and performance at a glance.",
  keywords: ["AL Jabal Technical Services", "AL Jabal Tech", "Dashboard", "Quotations", "Invoices", "Payment Slips"],
  openGraph: {
    title: "Dashboard | AL Jabal Technical Services",
    description: "Monitor your business performance — quotations, invoices, slips, and client activity — all in one place.",
    type: "website",
    siteName: "AL Jabal Technical Services Portal",
  },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
