import React from "react";
import { WalletIcon } from "@/components/common/ui/icons";

interface PendingAmountSectionProps {
  totalPending: number;
}

export default function PendingAmountSection({ totalPending }: PendingAmountSectionProps) {
  return (
    <div className="flex-1 bg-white rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-slate-100/90 flex flex-col gap-4">
      {/* Heading */}
      <h3 className="text-sm sm:text-base font-bold text-[#050403] tracking-wide">Pending Amount</h3>

      <div className="flex flex-col gap-0">
        {/* Icon + Amount row */}
        <div className="flex items-center gap-4">
          <div className="w-13 h-13 rounded-full bg-[#F95F07]/10 border border-[#F95F07]/15 flex items-center justify-center shrink-0">
            <WalletIcon size={25} className="text-[#F95F07]" />
          </div>
          <p className="text-xl sm:text-[23px] font-extrabold text-[#F95F07] leading-tight -mt-3">{totalPending.toLocaleString()} PKR</p>
        </div>

        {/* Subtitle */}
        <p className="text-xs text-muted font-medium pl-17 leading-relaxed -mt-3">Outstanding balance from all slips</p>
      </div>
    </div>
  );
}
