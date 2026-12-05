/**
 * Skeleton for `CompanySettings/page.tsx` — mirrors the Organization Details
 * card (2-col grid: name, contact, email, website + full-width address) so the
 * `<Suspense>` swap is layout-shift-free. Pure server component.
 */
export default function CompanySettingsLoading() {
  return (
    <div className="px-4 pt-2.5 pb-4 sm:px-6 sm:pt-4 sm:pb-6 lg:px-8 lg:pt-5 lg:pb-8 space-y-6 lg:space-y-10 min-h-[calc(100vh-56px)] flex flex-col min-w-0">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div className="flex flex-col gap-1.5">
          <div className="w-48 h-6 sm:h-7 rounded bg-slate-100 animate-pulse" />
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
        <div className="space-y-5 flex-1 flex flex-col">
          {/* Card 1: Organization Details (2-col + full-width textarea) */}
          <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100">
              <div className="w-8 h-8 rounded-lg bg-[#F95F07]/10 animate-pulse shrink-0" />
              <div className="w-40 h-4 rounded bg-slate-100 animate-pulse" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="space-y-3">
                  <div className="w-28 h-3 rounded bg-slate-100 animate-pulse ml-0.5" />
                  <div className="w-full h-9 rounded bg-slate-100 animate-pulse" />
                </div>
              ))}
              <div className="space-y-3 sm:col-span-2">
                <div className="w-20 h-3 rounded bg-slate-100 animate-pulse ml-0.5" />
                <div className="w-full h-24 rounded bg-slate-50 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Action Bar — right-aligned single save button */}
          <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 flex justify-end items-center gap-4 mt-auto">
            <div className="w-full sm:w-36 h-10 rounded bg-[#F95F07]/20 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
