/**
 * Skeleton for `ManageInvoices/page.tsx` — mirrors filter bar + table +
 * pagination so the Suspense swap is layout-shift-free. Pure server component.
 * Invoice table has 8 columns (extra "From" badge vs Quotation's 7).
 */
export default function ManageInvoicesLoading() {
  return (
    <div className="px-4 pt-2.5 pb-4 sm:px-6 sm:pt-4 sm:pb-6 lg:px-8 lg:pt-5 lg:pb-8 space-y-6 lg:space-y-10 min-h-[calc(100vh-56px)] flex flex-col min-w-0">
      {/* Page Header (h2 + breadcrumb) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div className="flex flex-col gap-1.5">
          <div className="w-56 h-6 sm:h-7 rounded bg-slate-100 animate-pulse" />
          <div className="flex items-center gap-1.5">
            <div className="w-16 h-3 rounded bg-slate-100 animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-slate-100" />
            <div className="w-20 h-3 rounded bg-slate-100 animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-slate-100" />
            <div className="w-32 h-3 rounded bg-slate-100 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="flex-1 w-full flex flex-col">
        <div className="relative space-y-6">
          {/* Filter Bar */}
          <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] px-4 sm:px-6 py-4 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
            <div className="w-40 h-4 rounded bg-slate-100 animate-pulse" />
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
              <div className="grid grid-cols-2 gap-3 w-full sm:flex sm:flex-row sm:items-center sm:w-auto">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
                  <div className="w-10 h-3 rounded bg-slate-100 animate-pulse" />
                  <div className="w-full sm:w-[130px] h-9 rounded bg-slate-100 animate-pulse" />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
                  <div className="w-10 h-3 rounded bg-slate-100 animate-pulse" />
                  <div className="w-full sm:w-[130px] h-9 rounded bg-slate-100 animate-pulse" />
                </div>
              </div>
              <div className="w-full sm:w-24 h-9 rounded-lg bg-[#F95F07]/15 animate-pulse" />
            </div>
          </div>

          {/* Table Card */}
          <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] overflow-hidden pt-4">
            {/* Desktop View */}
            <div className="hidden md:block w-full overflow-x-auto">
              <div className="min-w-[800px] w-full">
                {/* Head */}
                <div className="grid grid-cols-8 gap-4 px-4 pt-4 pb-3 bg-gray-50/50 border-t border-b border-gray-100">
                  {["w-6", "w-24", "w-20", "w-16", "w-20", "w-14", "w-16", "w-20"].map((w, i) => (
                    <div key={i} className={`${w} h-3 rounded bg-slate-100 animate-pulse`} />
                  ))}
                </div>
                {/* Rows */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="grid grid-cols-8 gap-4 px-4 py-[14px] border-b border-gray-100 last:border-0">
                    <div className="w-6 h-3 rounded bg-slate-100 animate-pulse" />
                    <div className="w-24 h-3 rounded bg-slate-100 animate-pulse" />
                    <div className="w-32 h-3 rounded bg-slate-100 animate-pulse" />
                    <div className="w-20 h-3 rounded bg-slate-100 animate-pulse" />
                    <div className="w-20 h-3 rounded bg-slate-100 animate-pulse" />
                    <div className="w-14 h-4 rounded bg-slate-100 animate-pulse" />
                    <div className="flex items-center gap-6">
                      <div className="w-3.5 h-3.5 rounded bg-slate-100 animate-pulse" />
                      <div className="w-3.5 h-3.5 rounded bg-slate-100 animate-pulse" />
                      <div className="w-3.5 h-3.5 rounded bg-slate-100 animate-pulse" />
                    </div>
                    <div className="w-20 h-7 rounded-lg bg-[#F95F07]/10 animate-pulse" />
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile View */}
            <div className="space-y-4 md:hidden p-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-white border border-gray-100 rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5">
                        <div className="w-16 h-3 rounded bg-[#F95F07]/10 animate-pulse" />
                        <div className="w-14 h-3 rounded bg-slate-100 animate-pulse" />
                      </div>
                      <div className="w-32 h-4 rounded bg-slate-100 animate-pulse" />
                      <div className="w-24 h-3 rounded bg-slate-100 animate-pulse" />
                    </div>
                    <div className="space-y-1.5 text-right">
                      <div className="w-16 h-3 rounded bg-slate-100 animate-pulse ml-auto" />
                      <div className="w-20 h-4 rounded bg-slate-100 animate-pulse ml-auto" />
                    </div>
                  </div>
                  <div className="bg-gray-50/50 rounded-lg p-3 flex items-center gap-3 border border-gray-100/50">
                    <div className="w-8 h-8 rounded-full bg-slate-100 animate-pulse shrink-0" />
                    <div className="flex-1 space-y-1">
                      <div className="w-14 h-3 rounded bg-slate-100 animate-pulse" />
                      <div className="w-32 h-3 rounded bg-slate-100 animate-pulse" />
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-3.5 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 animate-pulse" />
                      <div className="w-8 h-8 rounded-lg bg-slate-100 animate-pulse" />
                      <div className="w-8 h-8 rounded-lg bg-slate-100 animate-pulse" />
                    </div>
                    <div className="w-24 h-9 rounded-lg bg-[#F95F07]/15 animate-pulse" />
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-4 sm:px-6 py-4 border-t border-gray-100 bg-white">
              <div className="w-48 h-3 rounded bg-slate-100 animate-pulse" />
              <div className="flex items-center gap-1.5">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="w-8 h-8 rounded bg-slate-100 animate-pulse" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
