"use client";

import { PencilIcon, TrashIcon } from "@/components/common/ui";
import type { Term } from "@/sanity/queries/terms";

interface TermsListCardProps {
  terms: Term[];
  onEdit: (term: Term) => void;
  onDelete: (id: string) => void;
}

export default function TermsListCard({ terms, onEdit, onDelete }: TermsListCardProps) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-[#050403] text-center sm:text-left">Existing Terms &amp; Conditions</h3>
        </div>
        <div className="flex items-center justify-center">
          <span className="bg-[#F95F07]/10 text-[#F95F07] text-xs font-semibold px-3 py-1 rounded-full">{terms.length} Sections</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {terms.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-12 text-center">
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">No terms defined yet</p>
          </div>
        ) : (
          terms.map((term) => (
            <div key={term._id} className="group bg-white border border-slate-100/90 rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] space-y-4 hover:shadow-[0_8px_30px_rgb(0,0,0,0.05)] hover:border-[#F95F07]/25 transition-all duration-300">
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="w-9 h-9 rounded-full bg-[#F95F07]/10 text-[#F95F07] flex items-center justify-center text-xs font-bold shrink-0">{term.order ?? 0}</div>
                  <div className="space-y-2 flex-1">
                    <h4 className="text-sm font-bold text-[#050403] capitalize tracking-wide">{term.title}</h4>
                    <div className="text-xs text-gray-500 leading-relaxed max-w-3xl prose prose-sm term-content" dangerouslySetInnerHTML={{ __html: term.content }} />
                  </div>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button onClick={() => onEdit(term)} className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-200 flex items-center justify-center cursor-pointer" title="Edit">
                    <PencilIcon size={13} />
                  </button>
                  <button onClick={() => onDelete(term._id)} className="w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200 flex items-center justify-center cursor-pointer" title="Delete">
                    <TrashIcon size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
