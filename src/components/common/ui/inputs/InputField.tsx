import type { ChangeEvent } from "react";

type FocusColor = "primary" | "blue" | "orange";

interface InputFieldProps {
  id: string;
  label?: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
  readOnly?: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  value?: number | string;
  className?: string;
  min?: number | string;
  max?: number | string;
  focusColor?: FocusColor;
}

export default function InputField({ id, label, type = "text", placeholder, readOnly = false, onChange, value = "", className = "", min, max, focusColor = "primary" }: InputFieldProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={id} className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5">
          {label}
        </label>
      )}
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        readOnly={readOnly}
        onChange={onChange}
        value={value}
        min={min}
        max={max}
        className={`w-full px-3 py-2 rounded bg-white border border-gray-200 text-dark text-sm font-normal tracking-wide transition-all duration-150 focus:outline-none disabled:bg-gray-50 disabled:text-gray-400 ${focusColor === "blue" ? "focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20" : focusColor === "orange" ? "focus:border-[#F95F07] focus:ring-1 focus:ring-[#F95F07]/20" : "focus:border-primary"} ${className}`}
      />
    </div>
  );
}
