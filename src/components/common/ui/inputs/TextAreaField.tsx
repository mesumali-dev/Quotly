import type { ChangeEvent } from "react";

type FocusColor = "primary" | "orange";

interface TextAreaFieldProps {
  id: string;
  label?: string;
  placeholder?: string;
  value?: string;
  rows?: number;
  className?: string;
  focusColor?: FocusColor;
  onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
}

export default function TextAreaField({ id, label, placeholder, value, rows = 3, className = "", focusColor = "primary", onChange }: TextAreaFieldProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={id} className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5">
          {label}
        </label>
      )}
      <textarea
        id={id}
        name={id}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full px-3 py-2 rounded bg-white border border-gray-200 text-dark text-sm font-normal tracking-wide transition-all duration-150 focus:outline-none resize-none ${focusColor === "orange" ? "focus:border-[#F95F07] focus:ring-1 focus:ring-[#F95F07]/20" : "focus:border-primary"} ${className}`}
      />
    </div>
  );
}
