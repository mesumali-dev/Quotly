"use client";

import { useCallback } from "react";
import { ChevronRightIcon } from "@/components/common/ui";
import { useSlipContext } from "./SlipContext";
import ManageSlip from "./ManageSlip";
import EditSlipForm from "./EditSlipForm";
import type { SlipType } from "@/types/slipTypes";
import type { CompanySettings } from "@/types/settingsTypes";

interface ManageSlipsClientProps {
  initialSlips: SlipType[];
  companySettings?: CompanySettings;
}

export default function ManageSlipsClient({ initialSlips, companySettings }: ManageSlipsClientProps) {
  const { isEditing, editableSlip, setIsEditing, setEditableSlip } = useSlipContext();

  const handleEditDone = useCallback(() => {
    setIsEditing(false);
    setEditableSlip(null);
  }, [setIsEditing, setEditableSlip]);

  return (
    <div className="px-4 pt-2.5 pb-4 sm:px-6 sm:pt-4 sm:pb-6 lg:px-8 lg:pt-5 lg:pb-8 space-y-6 lg:space-y-10 min-h-[calc(100vh-56px)] flex flex-col min-w-0">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-lg sm:text-[22px] font-bold tracking-wide text-[#050403] capitalize">{isEditing ? "Edit Payment Slip" : "Manage Payment Slips"}</h2>
          <div className="flex items-center gap-1.5 text-xs text-muted font-medium">
            <span>Dashboard</span>
            <ChevronRightIcon size={10} className="text-gray-400 shrink-0" />
            <span>Slip</span>
            <ChevronRightIcon size={10} className="text-gray-400 shrink-0" />
            <span className="text-[#050403] font-semibold">{isEditing ? "Edit Payment Slip" : "Manage Payment Slips"}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full flex flex-col">{isEditing && editableSlip ? <EditSlipForm slip={editableSlip} allSlips={initialSlips} onDone={handleEditDone} /> : <ManageSlip initialSlips={initialSlips} companySettings={companySettings} />}</div>
    </div>
  );
}
