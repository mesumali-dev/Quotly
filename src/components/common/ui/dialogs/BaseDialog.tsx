import type { ReactNode } from "react";
import { CloseIcon } from "../icons";

interface BaseDialogProps {
  onClose: () => void;
  children: ReactNode;
  showCloseButton?: boolean;
  maxWidthClassName?: string;
  /** Disable padding so callers can fully control spacing inside the card. */
  unpadded?: boolean;
}

/**
 * Shared modal shell: backdrop + animated card + close-X.
 * Pure presentational, no internal state — safe as a server component.
 * Callers pass their own header / body / footer as children.
 */
export default function BaseDialog({ onClose, children, showCloseButton = true, maxWidthClassName = "max-w-[360px]", unpadded = false }: BaseDialogProps) {
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-dark/50 animate-in fade-in duration-300 p-4">
      <div className={`relative bg-white rounded-md shadow-[0_20px_50px_rgba(0,0,0,0.1)] w-full ${maxWidthClassName} border border-gray-100 animate-in zoom-in-95 duration-200 overflow-hidden`}>
        {showCloseButton && (
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 hover:bg-gray-100/50 p-1.5 rounded-lg transition-all duration-200 cursor-pointer flex items-center justify-center" aria-label="Close">
            <CloseIcon size={18} className="shrink-0" />
          </button>
        )}
        <div className={unpadded ? "" : "p-6 sm:p-8 space-y-6"}>{children}</div>
      </div>
    </div>
  );
}

interface DialogHeaderProps {
  icon?: ReactNode;
  iconContainerClassName?: string;
  title?: string;
  children?: ReactNode;
}

/** Centered icon-bubble + title row used by ConfirmDialog / DeleteDialog / SuccessDialog / ErrorDialog. */
export function DialogHeader({ icon, iconContainerClassName = "bg-primary/10 border border-primary/20 text-primary", title, children }: DialogHeaderProps) {
  return (
    <div className="flex flex-col items-center text-center pt-2">
      {icon && <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-transform duration-300 hover:scale-105 shadow-sm ${iconContainerClassName}`}>{icon}</div>}
      <div className="space-y-2 w-full">
        {title && <h2 className="text-xl font-bold text-dark tracking-wide pb-1.5">{title}</h2>}
        {children}
      </div>
    </div>
  );
}
