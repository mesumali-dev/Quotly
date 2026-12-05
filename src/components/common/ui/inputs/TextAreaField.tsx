import type { ChangeEvent } from "react";

interface TextAreaFieldProps {
  id: string;
  label?: string;
  placeholder?: string;
  value?: string;
  rows?: number;
  className?: string;
  onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
}

export default function TextAreaField({ id, label, placeholder, value, rows = 3, className = "", onChange }: TextAreaFieldProps) {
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
        className={`w-full px-3 py-2 rounded bg-white border border-gray-200 text-dark text-sm font-normal tracking-wide transition-all duration-150 focus:border-primary focus:outline-none resize-none ${className}`}
      />
    </div>
  );
}
