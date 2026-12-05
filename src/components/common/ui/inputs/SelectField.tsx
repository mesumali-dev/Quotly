import type { ChangeEvent } from "react";

type FocusColor = "primary" | "blue" | "orange";

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

interface SelectFieldProps {
  id: string;
  label?: string;
  options: SelectOption[];
  placeholder?: string;
  value?: string | number;
  onChange?: (e: ChangeEvent<HTMLSelectElement>) => void;
  disabled?: boolean;
  multiple?: boolean;
  className?: string;
  focusColor?: FocusColor;
}

export default function SelectField({ id, label, options, placeholder, value, onChange, disabled = false, multiple = false, className = "", focusColor = "primary" }: SelectFieldProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={id} className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5">
          {label}
        </label>
      )}
      <div className="relative">
        <select id={id} name={id} multiple={multiple} disabled={disabled} onChange={onChange} value={value} className={`w-full pl-3 pr-9 py-2 rounded bg-white border border-gray-200 text-dark text-sm font-normal tracking-wide transition-all duration-150 focus:outline-none appearance-none cursor-pointer ${focusColor === "blue" ? "focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20" : focusColor === "orange" ? "focus:border-[#F95F07] focus:ring-1 focus:ring-[#F95F07]/20" : "focus:border-primary"} ${className}`}>
          {placeholder && !multiple && (
            <option value="" disabled className="text-gray-400">
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={String(opt.value)} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
    </div>
  );
}
