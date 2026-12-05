import Dashboard from "@/components/Dashboard/Dashboard";
import { buildDashboardViewModel } from "@/components/Dashboard/buildDashboardViewModel";
import { fetchDashboardData } from "@/sanity/queries/dashboard";
import type { DashboardPeriod } from "@/types/dashboard";

export const revalidate = 0;

interface DashboardPageProps {
  searchParams: Promise<{ period?: string }>;
}

function parsePeriod(value: string | undefined): DashboardPeriod {
  if (value === "6") return 6;
  if (value === "3") return 3;
  return 12;
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const { period } = await searchParams;
  const selectedPeriod = parsePeriod(period);

  const raw = await fetchDashboardData();
  const viewModel = buildDashboardViewModel(raw, selectedPeriod);

  return <Dashboard viewModel={viewModel} />;
}
