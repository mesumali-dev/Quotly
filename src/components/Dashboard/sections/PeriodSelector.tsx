"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { ChevronDownIcon, CalendarIcon } from "@/components/common/ui/icons";
import type { DashboardPeriod } from "@/types/dashboard";

const PERIODS: ReadonlyArray<DashboardPeriod> = [12, 6, 3];

interface PeriodSelectorProps {
  selectedPeriod: DashboardPeriod;
  dateRangeText: string;
}

export default function PeriodSelector({ selectedPeriod, dateRangeText }: PeriodSelectorProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handlePeriodChange = (period: DashboardPeriod) => {
    setIsDropdownOpen(false);

    // Create new URL search parameters
    const params = new URLSearchParams(window.location.search);
    params.set("period", String(period));

    // Push update to routing tree
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="relative shrink-0">
      <button onClick={() => setIsDropdownOpen((prev) => !prev)} className="flex items-center gap-2 text-xs font-medium text-dark bg-white border border-slate-200/80 rounded-md px-3.5 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:bg-slate-50 active:scale-[0.98] transition-all cursor-pointer select-none tracking-wide">
        <CalendarIcon size={14} className="text-muted" />
        <span>{dateRangeText}</span>
        <ChevronDownIcon size={14} className={`text-muted transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
      </button>

      {isDropdownOpen && (
        <>
          {/* Overlay to close on click outside */}
          <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)}></div>

          {/* Dropdown Menu */}
          <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-xl shadow-[0_10px_25px_-5px_rgba(0,0,0,0.08)] py-1.5 z-50 animate-fadeIn">
            {PERIODS.map((period) => (
              <button key={period} onClick={() => handlePeriodChange(period)} className={`w-full text-left px-4 py-2 text-xs font-medium transition-colors flex items-center justify-between cursor-pointer ${selectedPeriod === period ? "text-[#050403] bg-[#F95F07]/10 font-bold" : "text-slate-600 hover:bg-slate-50"}`}>
                <span>{period} Months</span>
                {selectedPeriod === period && <span className="w-1.5 h-1.5 rounded-full bg-[#F95F07]"></span>}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
