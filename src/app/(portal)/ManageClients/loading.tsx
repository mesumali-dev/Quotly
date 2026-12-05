/**
 * Skeleton for `ManageClients/page.tsx` — mirrors overview bar + 6-column table +
 * mobile card list so the Suspense swap is layout-shift-free. Pure server component.
 */
export default function ManageClientsLoading() {
  return (
    <div className="px-4 pt-2.5 pb-4 sm:px-6 sm:pt-4 sm:pb-6 lg:px-8 lg:pt-5 lg:pb-8 space-y-6 lg:space-y-10 min-h-[calc(100vh-56px)] flex flex-col min-w-0">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div className="flex flex-col gap-1.5">
          <div className="w-52 h-6 sm:h-7 rounded bg-slate-100 animate-pulse" />
          <div className="flex items-center gap-1.5">
            <div className="w-16 h-3 rounded bg-slate-100 animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-slate-100" />
            <div className="w-14 h-3 rounded bg-slate-100 animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-slate-100" />
            <div className="w-32 h-3 rounded bg-slate-100 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="flex-1 w-full flex flex-col">
        <div className="relative space-y-6">
          {/* Overview Bar */}
          <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] px-4 sm:px-6 py-4 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
            <div className="w-32 h-4 rounded bg-slate-100 animate-pulse mx-auto md:mx-0" />
            <div className="w-24 h-9 rounded bg-[#F95F07]/15 animate-pulse" />
          </div>

          {/* Table Card */}
          <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] overflow-hidden pt-4">
            {/* Desktop View */}
            <div className="hidden lg:block overflow-x-auto">
              <div className="min-w-[800px] w-full">
                {/* Head */}
                <div className="grid grid-cols-6 gap-4 px-4 pt-4 pb-3 bg-gray-50/50 border-t border-b border-gray-100">
                  {["w-6", "w-20", "w-24", "w-20", "w-20", "w-16"].map((w, i) => (
                    <div key={i} className={`${w} h-3 rounded bg-slate-100 animate-pulse`} />
                  ))}
                </div>
                {/* Rows */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="grid grid-cols-6 gap-4 px-4 py-[14px] border-b border-gray-100 last:border-0">
                    <div className="w-6 h-3 rounded bg-slate-100 animate-pulse" />
                    <div className="w-32 h-3 rounded bg-slate-100 animate-pulse" />
                    <div className="w-20 h-3 rounded bg-slate-100 animate-pulse" />
                    <div className="w-24 h-3 rounded bg-slate-100 animate-pulse" />
                    <div className="w-28 h-3 rounded bg-slate-100 animate-pulse" />
                    <div className="flex items-center gap-6">
                      <div className="w-3.5 h-3.5 rounded bg-slate-100 animate-pulse" />
                      <div className="w-3.5 h-3.5 rounded bg-slate-100 animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile View */}
            <div className="lg:hidden p-4 space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-white border border-gray-100 rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <div className="w-12 h-3 rounded bg-slate-100 animate-pulse" />
                      <div className="w-28 h-4 rounded bg-slate-100 animate-pulse" />
                      <div className="w-20 h-3 rounded bg-slate-100 animate-pulse" />
                    </div>
                    <div className="w-6 h-4 rounded bg-slate-100 animate-pulse" />
                  </div>
                  <div className="bg-gray-50/50 rounded-lg p-3 space-y-2.5 border border-gray-100/50">
                    <div className="flex items-center gap-2.5">
                      <div className="w-3.5 h-3.5 rounded bg-slate-100 animate-pulse" />
                      <div className="w-28 h-3 rounded bg-slate-100 animate-pulse" />
                    </div>
                    <div className="flex items-start gap-2.5 border-t border-gray-100/80 pt-2">
                      <div className="w-3.5 h-3.5 rounded bg-slate-100 animate-pulse mt-0.5" />
                      <div className="w-40 h-3 rounded bg-slate-100 animate-pulse" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 animate-pulse" />
                    <div className="w-8 h-8 rounded-lg bg-red-50 animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
