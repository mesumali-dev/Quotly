import dynamic from "next/dynamic";
import type { DashboardViewModel } from "@/types/dashboard";

import StatCardsSection from "./sections/StatCardsSection";
import PendingAmountSection from "./sections/PendingAmountSection";
import ActionRequiredSection from "./sections/ActionRequiredSection";
import RecentActivitiesSection from "./sections/RecentActivitiesSection";
import PeriodSelector from "./sections/PeriodSelector";

const FinancialChartSection = dynamic(() => import("./sections/FinancialChartSection"));

interface DashboardProps {
  viewModel: DashboardViewModel;
}

export default function Dashboard({ viewModel }: DashboardProps) {
  const { counts, totalPending, dateRangeText, recentActivities, chartData, selectedPeriod } = viewModel;
  const lastUpdated = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });

  return (
    <div className="px-4 pt-2.5 pb-4 sm:px-6 sm:pt-4 sm:pb-6 lg:px-8 lg:pt-5 lg:pb-8 space-y-6 lg:space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg sm:text-[22px] font-bold tracking-wide text-[#050403] capitalize">Dashboard Overview</h2>
          <p className="text-xs text-muted font-medium">Last updated: {lastUpdated}</p>
        </div>

        <PeriodSelector selectedPeriod={selectedPeriod} dateRangeText={dateRangeText} />
      </div>

      <StatCardsSection counts={counts} />

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-4 sm:gap-6">
        <FinancialChartSection chartData={chartData} />

        <div className="flex flex-col sm:flex-row xl:flex-col gap-4">
          <PendingAmountSection totalPending={totalPending} />
          <ActionRequiredSection />
        </div>
      </div>

      <RecentActivitiesSection recentActivities={recentActivities} />
    </div>
  );
}
