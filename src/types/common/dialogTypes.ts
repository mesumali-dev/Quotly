import type { ReactNode } from "react";

export interface BaseDialogProps {
  onClose: () => void;
  title?: string;
  icon?: ReactNode;
  iconContainerClassName?: string;
  children: ReactNode;
  /** Render-prop for the footer button row. */
  footer: ReactNode;
  closeOnBackdrop?: boolean;
  showCloseButton?: boolean;
  maxWidthClassName?: string;
}

export interface ConfirmableDialogProps {
  onCancel: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  highlightText?: string;
  subMessage?: string;
  confirmText?: string;
  cancelText?: string;
}

export interface ErrorDialogProps {
  onClose: () => void;
  title?: string;
  message?: string;
  buttonText?: string;
}

export interface SuccessDialogProps {
  onClose: () => void;
  onView?: () => void;
  title?: string | null;
  message?: string | null;
  confirmText?: string;
  cancelText?: string;
  /** Backwards-compat alias for cancelText. */
  buttonText?: string;
}

export interface ToastProps {
  show: boolean;
  title: string;
  message: string;
  onClose: () => void;
  duration?: number;
}
