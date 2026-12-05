"use client";

import { FiSave, FiX } from "react-icons/fi";
import RichTextEditor from "@/components/common/RichTextEditor";
import { InputField } from "@/components/common/ui";
import type { UseTermFormReturn } from "./hooks/useTermForm";

interface TermFormCardProps {
  form: UseTermFormReturn;
  isPending: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export default function TermFormCard({ form, isPending, onSubmit, onCancel }: TermFormCardProps) {
  const { isEditing, title, setTitle, content, setContent, order, setOrder } = form;

  return (
    <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
      <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100 mb-6">
        <div className="w-8 h-8 rounded-lg bg-[#F95F07]/10 border border-[#F95F07]/15 flex items-center justify-center shrink-0">
          <svg className="w-4 h-4 text-[#F95F07]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-base font-bold text-[#050403] tracking-wide capitalize">{isEditing ? "Edit Term & Condition" : "Add New Term & Condition"}</h3>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          <div className="sm:col-span-1 space-y-2">
            <label htmlFor="order" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
              Section Order
            </label>
            <InputField id="order" type="number" placeholder="1" value={order} onChange={(e) => setOrder(parseInt(e.target.value) || 0)} focusColor="orange" />
          </div>
          <div className="sm:col-span-3 space-y-2">
            <label htmlFor="title" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
              Term Title / Name
            </label>
            <InputField id="title" type="text" placeholder="e.g., Payment Terms" value={title} onChange={(e) => setTitle(e.target.value)} focusColor="orange" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">Detailed Content</label>
          <RichTextEditor value={content} onChange={(val) => setContent(val)} placeholder="Enter terms details here..." />
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
          <button type="submit" disabled={isPending} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#F95F07] text-white py-2.5 px-5 rounded-lg hover:bg-[#e05506] shadow-[0_4px_14px_rgba(249,95,7,0.22)] transition-all duration-150 text-xs font-semibold capitalize tracking-wider disabled:opacity-50 cursor-pointer">
            <FiSave size={14} />
            {isPending ? "Saving..." : isEditing ? "Update Term" : "Add Term"}
          </button>
          {isEditing && (
            <button type="button" onClick={onCancel} className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-[#050403] rounded-lg text-xs font-semibold capitalize tracking-wider hover:bg-gray-50 transition-all cursor-pointer">
              Cancel
              <FiX size={14} />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
