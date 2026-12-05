import type { ReactNode } from "react";
import { QuestionIcon } from "../icons";
import BaseDialog, { DialogHeader } from "./BaseDialog";
import type { ConfirmableDialogProps } from "@/types/common";

interface ConfirmDialogProps extends ConfirmableDialogProps {
  icon?: ReactNode;
  children?: ReactNode;
  confirmButtonClassName?: string;
}

export default function ConfirmDialog({ onCancel, onConfirm, title = "Confirm Action", message = "Are you sure you want to perform this action?", highlightText, subMessage, confirmText = "Confirm", cancelText = "Cancel", icon, children, confirmButtonClassName }: ConfirmDialogProps) {
  return (
    <BaseDialog onClose={onCancel}>
      <DialogHeader icon={icon ?? <QuestionIcon size={36} className="animate-pulse-subtle" />} title={title}>
        {children ? (
          children
        ) : (
          <>
            <div className="space-y-0.5">
              <p className="text-sm font-normal text-gray-800 leading-relaxed px-2 tracking-wide">{message}</p>
              {highlightText && <p className="text-sm font-semibold text-primary tracking-wide select-all">{highlightText}</p>}
            </div>
            {subMessage && (
              <div className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-primary/5 border border-primary/15 rounded-md text-xs font-normal text-primary tracking-wide select-none">
                <span>{subMessage}</span>
              </div>
            )}
          </>
        )}
      </DialogHeader>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <button onClick={onCancel} className="py-2 bg-white text-gray-700 text-[13px] font-medium tracking-wide rounded-md hover:bg-gray-50 border border-gray-200 transition-all duration-200 cursor-pointer flex items-center justify-center">
          {cancelText}
        </button>
        <button onClick={onConfirm} className={`py-2 text-white text-[13px] font-medium tracking-wide rounded-md transition-all duration-200 cursor-pointer flex items-center justify-center ${confirmButtonClassName || "bg-primary hover:bg-primary/90"}`}>
          {confirmText}
        </button>
      </div>
    </BaseDialog>
  );
}
