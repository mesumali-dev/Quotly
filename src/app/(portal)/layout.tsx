import DashboardShell from "@/components/Dashboard/DashboardShell";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
