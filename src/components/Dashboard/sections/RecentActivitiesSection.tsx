import type { RecentActivity } from "@/types/dashboard";

interface RecentActivitiesSectionProps {
  recentActivities: RecentActivity[];
}

export default function RecentActivitiesSection({ recentActivities }: RecentActivitiesSectionProps) {
  return (
    <div className="bg-white rounded-xl p-5 sm:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-slate-100/90 mt-6 lg:mt-8">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base sm:text-lg font-bold text-[#050403] tracking-wide capitalize">Recent activities</h3>
        <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 tracking-wider uppercase bg-slate-100 border border-slate-200/50 px-2 py-0.5 rounded-full select-none">Latest Actions</span>
      </div>

      {/* Full-width Horizontal Divider Line */}
      <hr className="border-slate-100 -mx-5 sm:-mx-6 mb-5" />

      <div className="overflow-x-auto custom-scrollbar -mx-5 sm:-mx-6">
        <div className="inline-block min-w-full align-middle">
          <table className="min-w-150 sm:min-w-full w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[10.5px] font-medium text-muted uppercase tracking-wide">
                <th className="py-1.5 px-3 pl-5 sm:pl-6 text-left font-medium">Type</th>
                <th className="py-1.5 px-3 font-medium">Reference</th>
                <th className="py-1.5 px-3 font-medium">Client Name</th>
                <th className="py-1.5 px-3 text-right font-medium">Amount</th>
                <th className="py-1.5 px-3 pr-5 sm:pr-6 text-right font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 border-b border-slate-100">
              {recentActivities.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-xs text-slate-400 font-medium pl-5 sm:pl-6 pr-5 sm:pr-6">
                    No recent activities found.
                  </td>
                </tr>
              ) : (
                recentActivities.map((act) => {
                  let badgeColor = "text-purple-600 border-purple-500/20";
                  if (act.type === "Slip") badgeColor = "text-lime-600 border-lime-500/20";
                  if (act.type === "Quotation") badgeColor = "text-[#F95F07] bg-[#F95F07]/8 border-[#F95F07]/20";

                  return (
                    <tr key={act.id} className="hover:bg-slate-50/50 transition-colors text-[11px] sm:text-[11.5px] font-medium">
                      <td className="py-2 px-3 pl-5 sm:pl-6 text-left">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[9.5px] sm:text-[10px] font-bold tracking-wide border ${badgeColor}`}>{act.type}</span>
                      </td>
                      <td className="py-2 px-3">{act.ref}</td>
                      <td className="py-2 px-3">{act.clientName}</td>
                      <td className="py-2 px-3 text-right">{act.amount !== undefined ? `${act.amount.toLocaleString()} ${act.currency || "PKR"}` : "—"}</td>
                      <td className="py-2 px-3 pr-5 sm:pr-6 text-right">{act.date ? new Date(act.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
