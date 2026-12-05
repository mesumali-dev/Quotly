"use client";

import { useState } from "react";
import { FiBookOpen } from "react-icons/fi";
import { ChevronDownIcon } from "./ui/icons";
import type { Term } from "@/sanity/queries/terms";

interface TermSelectorProps {
  /** Server-prefetched terms. Pass via Invoice/Quotation form fields (which receive them from the route). */
  terms?: Term[];
  onSelect: (content: string) => void;
  placeholder?: string;
  variant?: "button" | "select";
}

export default function TermSelector({ terms = [], onSelect, placeholder = "Select Term (Optional)", variant = "button" }: TermSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen((prev) => !prev);

  return (
    <div className={`relative text-left ${variant === "select" ? "w-full" : "inline-block"}`}>
      <div>
        {variant === "select" ? (
          <button type="button" onClick={handleToggle} className="flex items-center justify-between w-full px-3 py-2 bg-white border border-gray-200 rounded text-dark text-sm font-normal tracking-wide transition-all duration-150 focus:border-primary focus:outline-none hover:bg-gray-50/50 cursor-pointer">
            <span className="text-gray-400 font-normal">{placeholder}</span>
            <ChevronDownIcon className={`text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} size={16} />
          </button>
        ) : (
          <button type="button" onClick={handleToggle} className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 text-gray-600 text-[10px] font-bold uppercase tracking-widest hover:bg-primary/5 hover:text-primary transition-all cursor-pointer">
            <FiBookOpen size={12} />
            Insert Saved Term
            <ChevronDownIcon className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} size={14} />
          </button>
        )}
      </div>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className={`absolute left-0 mt-1 bg-white border border-gray-200 shadow-xl z-20 max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-100 ${variant === "select" ? "w-full rounded-md" : "w-64 rounded-none"}`}>
            {terms.length === 0 ? (
              <div className="p-4 text-center text-xs text-gray-400 capitalize tracking-wide">No terms saved</div>
            ) : (
              <div className="py-1">
                {terms.map((term) => (
                  <button
                    key={term._id}
                    onClick={() => {
                      onSelect(term.content);
                      setIsOpen(false);
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs text-gray-700 hover:bg-primary/5 hover:text-primary border-b border-gray-50 last:border-0 transition-colors flex flex-col gap-1 cursor-pointer"
                  >
                    <span className="font-bold uppercase tracking-wide text-dark">{term.title}</span>
                    <span className="text-[10px] text-gray-400 truncate opacity-70">{term.content.replace(/<[^>]*>?/gm, "").substring(0, 50)}...</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
