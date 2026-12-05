import { FaTimes } from "react-icons/fa";
import BaseDialog, { DialogHeader } from "./BaseDialog";
import type { ErrorDialogProps } from "@/types/common";

export default function ErrorDialog({ onClose, title = "Error", message = "An unexpected error occurred.", buttonText = "Close" }: ErrorDialogProps) {
  return (
    <BaseDialog onClose={onClose} maxWidthClassName="max-w-sm">
      <DialogHeader icon={<FaTimes className="text-red-500 w-6 h-6" />} iconContainerClassName="bg-red-50 border border-red-100" title={title}>
        <p className="text-sm font-normal text-gray-800 leading-relaxed px-2 tracking-wide">{message}</p>
      </DialogHeader>

      <div className="flex justify-center pt-2">
        <button onClick={onClose} className="w-full py-2 bg-red-600 hover:bg-red-700 text-white text-[13px] font-medium tracking-wide rounded-md transition-all duration-200 cursor-pointer">
          {buttonText}
        </button>
      </div>
    </BaseDialog>
  );
}
