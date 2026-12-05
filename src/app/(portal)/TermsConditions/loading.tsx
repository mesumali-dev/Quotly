/**
 * Skeleton for `TermsConditions/page.tsx` — mirrors the form card + overview bar +
 * card list so the Suspense swap is layout-shift-free. Pure server component.
 */
export default function TermsConditionsLoading() {
  return (
    <div className="px-4 pt-2.5 pb-4 sm:px-6 sm:pt-4 sm:pb-6 lg:px-8 lg:pt-5 lg:pb-8 space-y-6 lg:space-y-10 min-h-[calc(100vh-56px)] flex flex-col min-w-0">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div className="flex flex-col gap-1.5">
          <div className="w-56 h-6 sm:h-7 rounded bg-slate-100 animate-pulse" />
          <div className="flex items-center gap-1.5">
            <div className="w-16 h-3 rounded bg-slate-100 animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-slate-100" />
            <div className="w-28 h-3 rounded bg-slate-100 animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-slate-100" />
            <div className="w-40 h-3 rounded bg-slate-100 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="flex-1 w-full flex flex-col">
        <div className="w-full flex flex-col gap-6 lg:gap-10">
          {/* Form Card */}
          <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100 mb-6">
              <div className="w-8 h-8 rounded-lg bg-[#F95F07]/10 animate-pulse shrink-0" />
              <div className="w-48 h-4 rounded bg-slate-100 animate-pulse" />
            </div>
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                <div className="sm:col-span-1 space-y-3">
                  <div className="w-24 h-3 rounded bg-slate-100 animate-pulse ml-0.5" />
                  <div className="w-full h-9 rounded bg-slate-100 animate-pulse" />
                </div>
                <div className="sm:col-span-3 space-y-3">
                  <div className="w-28 h-3 rounded bg-slate-100 animate-pulse ml-0.5" />
                  <div className="w-full h-9 rounded bg-slate-100 animate-pulse" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="w-28 h-3 rounded bg-slate-100 animate-pulse ml-0.5" />
                <div className="w-full h-40 rounded bg-slate-50 animate-pulse" />
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                <div className="w-full sm:w-32 h-10 rounded bg-[#F95F07]/20 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Overview Bar */}
          <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
            <div className="w-48 h-4 rounded bg-slate-100 animate-pulse mx-auto sm:mx-0" />
            <div className="w-24 h-6 rounded-full bg-[#F95F07]/15 animate-pulse mx-auto sm:mx-0" />
          </div>

          {/* List Card Skeletons */}
          <div className="grid grid-cols-1 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    <div className="w-9 h-9 rounded-full bg-[#F95F07]/10 animate-pulse shrink-0" />
                    <div className="space-y-2 flex-1">
                      <div className="w-40 h-4 rounded bg-slate-100 animate-pulse" />
                      <div className="w-full max-w-3xl h-3 rounded bg-slate-100 animate-pulse" />
                      <div className="w-3/4 max-w-2xl h-3 rounded bg-slate-100 animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
