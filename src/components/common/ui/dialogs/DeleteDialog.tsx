import { FaTrashAlt } from "react-icons/fa";
import BaseDialog, { DialogHeader } from "./BaseDialog";
import type { ConfirmableDialogProps } from "@/types/common";

export default function DeleteDialog({ onCancel, onConfirm, title = "Confirm Delete", message = "Are you sure you want to delete this item?", highlightText, subMessage, confirmText = "Delete", cancelText = "Cancel" }: ConfirmableDialogProps) {
  return (
    <BaseDialog onClose={onCancel}>
      <DialogHeader icon={<FaTrashAlt className="text-[#d70000] w-6 h-6 animate-pulse-subtle" />} iconContainerClassName="bg-[#FEF2F2] border border-[#FEE2E2]" title={title}>
        <div className="space-y-0.5">
          <p className="text-sm font-normal text-gray-800 leading-relaxed px-2 tracking-wide">{message}</p>
          {highlightText && <p className="text-sm font-semibold text-[#d70000] tracking-wide select-all">{highlightText}</p>}
        </div>
        {subMessage && (
          <div className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-[#FEF2F2] border border-[#FEE2E2] rounded-md text-xs font-normal text-[#d70000] tracking-wide select-none">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg>
            <span>{subMessage}</span>
          </div>
        )}
      </DialogHeader>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <button onClick={onCancel} className="py-2 bg-white text-gray-700 text-[13px] font-medium tracking-wide rounded-md hover:bg-gray-50 border border-gray-200 transition-all duration-200 cursor-pointer flex items-center justify-center">
          {cancelText}
        </button>
        <button onClick={onConfirm} className="py-2 bg-[#ea2b2b] hover:bg-[#c53030] text-white text-[13px] font-medium tracking-wide rounded-md transition-all duration-200 cursor-pointer flex items-center justify-center">
          {confirmText}
        </button>
      </div>
    </BaseDialog>
  );
}
