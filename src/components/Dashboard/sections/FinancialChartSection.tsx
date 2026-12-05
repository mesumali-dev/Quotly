"use client";

import { ChevronDownIcon } from "@/components/common/ui/icons";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import type { TooltipContentProps } from "recharts";
import type { ChartDataPoint } from "@/types/dashboard";

function CustomTooltip({ active, payload, label }: TooltipContentProps<number, string>) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="bg-[#050403]/95 backdrop-blur-md border border-neutral-800 p-3.5 rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.15)] text-white">
      <p className="text-[10px] text-slate-400 font-semibold mb-2 uppercase tracking-wider">{String(label ?? "")}</p>
      <div className="space-y-1.5">
        {payload.map((entry, index) => {
          const color = (entry.stroke as string | undefined) || (entry.color as string | undefined) || "#fff";
          const value = typeof entry.value === "number" ? entry.value : 0;
          return (
            <div key={index} className="flex items-center justify-between gap-6">
              <span className="flex items-center gap-1.5 text-xs text-slate-300 font-medium">
                <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: color }} />
                {entry.name}
              </span>
              <span className="text-xs font-bold font-mono">{value.toLocaleString()} PKR</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface FinancialChartSectionProps {
  chartData: ChartDataPoint[];
}

export default function FinancialChartSection({ chartData }: FinancialChartSectionProps) {
  return (
    <div className="bg-white rounded-xl p-5 sm:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-slate-100/90 min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold text-[#050403] tracking-wide capitalize">Financial Overview</h3>
          </div>

          <div className="flex items-center gap-5 mt-2">
            <div className="flex items-center gap-2">
              <div className="relative flex items-center w-6">
                <div className="w-full h-0.5 bg-[#F95F07] rounded-full" />
                <span className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#F95F07] border-2 border-white shadow-sm" />
              </div>
              <span className="text-xs font-medium text-[#050403]/80">Quotations</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex items-center w-6">
                <div className="w-full h-0.5 bg-[#a855f7] rounded-full" />
                <span className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#a855f7] border-2 border-white shadow-sm" />
              </div>
              <span className="text-xs font-medium">Invoices</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex items-center w-6">
                <div className="w-full h-0.5 bg-[#84cc16] rounded-full" />
                <span className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#84cc16] border-2 border-white shadow-sm" />
              </div>
              <span className="text-xs font-medium">Slips</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button className="flex items-center gap-2 text-[10px] sm:text-xs font-medium text-dark border border-gray-200 rounded-md px-3.5 py-2 select-none cursor-pointer">
            <span>This Year</span>
            <ChevronDownIcon size={14} className="text-muted" />
          </button>
        </div>
      </div>

      <div className="h-56.25 w-full mt-4 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 11, fontWeight: 500 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 11, fontWeight: 500 }} tickFormatter={(val) => (val >= 1000 ? `${(val / 1000).toFixed(0)}k` : String(val))} dx={-5} />
            <Tooltip content={(props) => <CustomTooltip {...(props as TooltipContentProps<number, string>)} />} cursor={{ stroke: "#E2E8F0", strokeWidth: 1.2, strokeDasharray: "4 4" }} />
            <Line type="monotone" dataKey="quotations" stroke="#F95F07" strokeWidth={3} dot={{ fill: "#fff", stroke: "#F95F07", strokeWidth: 2, r: 4 }} activeDot={{ r: 6, stroke: "#fff", strokeWidth: 2, fill: "#F95F07" }} name="Quotations" />
            <Line type="monotone" dataKey="slips" stroke="#84cc16" strokeWidth={3} dot={{ fill: "#fff", stroke: "#84cc16", strokeWidth: 2, r: 4 }} activeDot={{ r: 6, stroke: "#fff", strokeWidth: 2, fill: "#84cc16" }} name="Slips" />
            <Line type="monotone" dataKey="invoices" stroke="#a855f7" strokeWidth={3} dot={{ fill: "#fff", stroke: "#a855f7", strokeWidth: 2, r: 4 }} activeDot={{ r: 6, stroke: "#fff", strokeWidth: 2, fill: "#a855f7" }} name="Invoices" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
