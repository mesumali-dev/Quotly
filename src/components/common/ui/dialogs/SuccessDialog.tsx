import { FaCheck } from "react-icons/fa";
import BaseDialog, { DialogHeader } from "./BaseDialog";
import type { SuccessDialogProps } from "@/types/common";

const REF_PATTERN = /\b(QUO-\d+|INV-\d+|SLIP-\d+)\b/g;

function renderMessage(msg: string | null | undefined) {
  if (!msg) return null;
  const parts = msg.split(REF_PATTERN);
  if (parts.length === 1) return msg;
  return parts.map((part, i) => {
    if (/^(QUO-|INV-|SLIP-)\d+$/.test(part)) {
      return (
        <span key={i} className="text-[#059669] font-bold tracking-wide select-all">
          {part}
        </span>
      );
    }
    return part;
  });
}

export default function SuccessDialog({ onClose, onView, title = "Success", message = "Operation completed successfully.", confirmText = "View", cancelText = "Close", buttonText }: SuccessDialogProps) {
  const displayCancelText = buttonText || cancelText;

  return (
    <BaseDialog onClose={onClose}>
      <DialogHeader icon={<FaCheck className="w-6 h-6 animate-pulse-subtle" />} iconContainerClassName="bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669]" title={title ?? undefined}>
        <p className="text-sm font-normal text-gray-800 leading-relaxed px-2 tracking-wide">{renderMessage(message)}</p>
      </DialogHeader>

      <div className={onView ? "grid grid-cols-2 gap-3 pt-2" : "pt-2"}>
        {onView ? (
          <>
            <button onClick={onView} className="py-2 bg-white text-[#059669] hover:bg-[#ECFDF5] border border-[#059669] text-[13px] font-medium tracking-wide rounded-md transition-all duration-200 cursor-pointer flex items-center justify-center">
              {confirmText}
            </button>
            <button onClick={onClose} className="py-2 bg-[#059669] hover:bg-[#047857] text-white text-[13px] font-medium tracking-wide rounded-md transition-all duration-200 cursor-pointer flex items-center justify-center">
              {displayCancelText}
            </button>
          </>
        ) : (
          <button onClick={onClose} className="w-full py-2 bg-[#059669] hover:bg-[#047857] text-white text-[13px] font-medium tracking-wide rounded-md transition-all duration-200 cursor-pointer flex items-center justify-center">
            {displayCancelText}
          </button>
        )}
      </div>
    </BaseDialog>
  );
}
