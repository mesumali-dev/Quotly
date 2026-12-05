"use client";

import { useEffect } from "react";
import { FaCheck } from "react-icons/fa";
import { CloseIcon } from "../icons";
import type { ToastProps } from "@/types/common";

export default function Toast({ show, title, message, onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [show, duration, onClose]);

  if (!show) return null;

  return (
    <div className="fixed top-6 right-6 z-150 flex items-start gap-3 p-4 bg-white rounded-md border border-gray-100 shadow-[0_15px_40px_rgba(0,0,0,0.08)] min-w-70 max-w-85 animate-in slide-in-from-top-4 fade-in duration-300">
      <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
        <FaCheck size={12} />
      </div>
      <div className="flex-1 space-y-0.5 text-left pr-4">
        <h4 className="text-sm font-bold text-dark tracking-wide">{title}</h4>
        <p className="text-xs font-normal text-gray-500 leading-normal">{message}</p>
      </div>
      <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-0.5 rounded transition-colors cursor-pointer flex items-center justify-center" aria-label="Close">
        <CloseIcon size={14} className="shrink-0" />
      </button>
    </div>
  );
}
