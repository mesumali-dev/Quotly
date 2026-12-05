import { ClipboardListIcon, FileTextIcon, UsersIcon, CurveLineIcon } from "@/components/common/ui/icons";
import type { DashboardCounts } from "@/types/dashboard";

const statCards: ReadonlyArray<{
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  key: keyof DashboardCounts;
  colorClass: string;
  trendColor: string;
}> = [
  {
    label: "Total Quotations",
    icon: ClipboardListIcon,
    key: "quotations",
    colorClass: "bg-[#F95F07]/10 border-[#F95F07]/15 text-[#F95F07] shadow-[0_4px_12px_rgba(249,95,7,0.10)]",
    trendColor: "text-[#F95F07]",
  },
  {
    label: "Payment Slips",
    icon: FileTextIcon,
    key: "slips",
    colorClass: "bg-lime-500/10 border-lime-500/5 text-lime-600 shadow-[0_4px_12px_rgba(132,204,22,0.08)]",
    trendColor: "text-lime-500",
  },
  {
    label: "Total Invoices",
    icon: FileTextIcon,
    key: "invoices",
    colorClass: "bg-purple-500/10 border-purple-500/5 text-purple-600 shadow-[0_4px_12px_rgba(168,85,247,0.08)]",
    trendColor: "text-purple-500",
  },
  {
    label: "Total Clients",
    icon: UsersIcon,
    key: "clients",
    colorClass: "bg-blue-500/10 border-blue-500/5 text-blue-600 shadow-[0_4px_12px_rgba(59,130,246,0.08)]",
    trendColor: "text-blue-500",
  },
];

interface StatCardsSectionProps {
  counts: DashboardCounts;
}

export default function StatCardsSection({ counts }: StatCardsSectionProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {statCards.map(({ label, icon: Icon, key, colorClass, trendColor }) => (
        <div key={key} className="bg-white rounded-xl p-4 sm:p-6 flex items-center justify-between shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-slate-100/90">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            {/* Icon container */}
            <div className={`w-10 h-12 rounded-lg border flex items-center justify-center shrink-0 ${colorClass}`}>
              <Icon className="w-5.5 h-5.5" />
            </div>
            <div className="space-y-0.5 min-w-0">
              <p className="text-[11px] sm:text-xs font-semibold text-[#050403]/70 capitalize tracking-wider whitespace-nowrap">{label}</p>
              <p className="text-xl sm:text-2xl font-bold text-[#050403]">{counts[key] ?? 0}</p>
            </div>
          </div>
          {/* Curve line trend sparkline on the bottom right side */}
          <div className="shrink-0 pl-2 self-end pb-0.5">
            <CurveLineIcon className={trendColor} size={20} />
          </div>
        </div>
      ))}
    </div>
  );
}
