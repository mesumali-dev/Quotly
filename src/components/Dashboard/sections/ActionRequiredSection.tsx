import React from "react";
import Link from "next/link";
import { BellIcon, ChevronRightIcon } from "@/components/common/ui/icons";

export default function ActionRequiredSection() {
  return (
    <div className="flex-1 bg-white rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-slate-100/90 flex flex-col gap-4">
      {/* Heading */}
      <h3 className="text-sm sm:text-base font-bold text-[#050403] tracking-wide">Action Required</h3>

      {/* Icon + Description Row */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-[#F95F07]/10 border border-[#F95F07]/15 flex items-center justify-center shrink-0">
          <BellIcon size={22} className="text-[#F95F07]" />
        </div>
        <p className="text-xs text-muted leading-relaxed font-medium">Review pending slips and follow up with client for collection.</p>
      </div>

      {/* Action button */}
      <Link href="/ManageSlips" className="block w-full mt-1">
        <button className="w-full py-2.5 px-4 rounded-lg bg-[#F95F07]/10 hover:bg-[#F95F07]/15 active:scale-[0.98] transition-all flex items-center justify-between text-xs font-bold text-[#F95F07] group cursor-pointer tracking-wide">
          <span>View Pending slips</span>
          <ChevronRightIcon size={14} className="text-[#F95F07] group-hover:translate-x-0.5 transition-transform duration-200" />
        </button>
      </Link>
    </div>
  );
}
