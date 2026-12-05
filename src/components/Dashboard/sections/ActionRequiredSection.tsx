import React from "react";
import Link from "next/link";
import { BellIcon, ChevronRightIcon } from "@/components/common/ui/icons";

export default function ActionRequiredSection() {
  return (
    <div className="flex-1 bg-white rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-slate-100/90 flex flex-col gap-4">
      {/* Heading */}
      <h3 className="text-sm sm:text-base font-bold text-dark tracking-wide">Action Required</h3>

      {/* Icon + Description Row */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-primary/10 border-primary/10 flex items-center justify-center shrink-0">
          <BellIcon size={22} className="text-primary" />
        </div>
        <p className="text-xs text-muted leading-relaxed font-medium">Review pending slips and follow up with client for collection.</p>
      </div>

      {/* Action button */}
      <Link href="/ManageSlips" className="block w-full mt-1">
        <button className="w-full py-2.5 px-4 rounded-lg bg-primary/10 hover:bg-primary/15 active:scale-[0.98] transition-all flex items-center justify-between text-xs font-bold text-primary group cursor-pointer tracking-wide">
          <span>View Pending slips</span>
          <ChevronRightIcon size={14} className="text-primary group-hover:translate-x-0.5 transition-transform duration-200" />
        </button>
      </Link>
    </div>
  );
}
