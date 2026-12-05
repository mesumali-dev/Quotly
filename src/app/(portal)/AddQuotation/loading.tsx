/**
 * Skeleton for `AddQuotation/page.tsx` — mirrors the page chrome 1:1 so
 * `<Suspense>` swap-in is layout-shift-free. Pure server component.
 */
export default function AddQuotationLoading() {
  return (
    <div className="px-4 pt-2.5 pb-4 sm:px-6 sm:pt-4 sm:pb-6 lg:px-8 lg:pt-5 lg:pb-8 space-y-6 lg:space-y-10 min-h-[calc(100vh-56px)] flex flex-col min-w-0">
      {/* Page Header (matches real h2 + breadcrumb chips) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div className="flex flex-col gap-1.5">
          <div className="w-48 h-6 sm:h-7 rounded bg-slate-100 animate-pulse" />
          <div className="flex items-center gap-1.5">
            <div className="w-16 h-3 rounded bg-slate-100 animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-slate-100" />
            <div className="w-20 h-3 rounded bg-slate-100 animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-slate-100" />
            <div className="w-24 h-3 rounded bg-slate-100 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Form Grid */}
      <div className="flex-1 w-full flex flex-col">
        <div className="space-y-5 flex-1 flex flex-col">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Column */}
            <div className="lg:col-span-8 space-y-5">
              {/* Card 1: Quotation Information */}
              <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
                <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100">
                  <div className="w-5 h-5 rounded bg-slate-100 animate-pulse shrink-0" />
                  <div className="w-44 h-4 rounded bg-slate-100 animate-pulse" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr_2fr_2fr] gap-4">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="space-y-3">
                      <div className="w-24 h-3 rounded bg-slate-100 animate-pulse ml-0.5" />
                      <div className="w-full h-9 rounded bg-slate-100 animate-pulse" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 2: Client Details */}
              <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
                <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100">
                  <div className="w-5 h-5 rounded bg-slate-100 animate-pulse shrink-0" />
                  <div className="w-32 h-4 rounded bg-slate-100 animate-pulse" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="space-y-3">
                      <div className="w-28 h-3 rounded bg-slate-100 animate-pulse ml-0.5" />
                      <div className="w-full h-9 rounded bg-slate-100 animate-pulse" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 3: Item Details */}
              <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded bg-slate-100 animate-pulse shrink-0" />
                  <div className="w-28 h-4 rounded bg-slate-100 animate-pulse" />
                </div>
                <div className="border border-gray-100 rounded-lg overflow-hidden">
                  {/* Table head */}
                  <div className="hidden md:grid grid-cols-[40px_3fr_1fr_1fr_1fr_60px] gap-3 px-2 py-3 bg-gray-50/50 border-b border-gray-100">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="h-3 rounded bg-slate-100 animate-pulse" />
                    ))}
                  </div>
                  {/* Rows */}
                  {[0, 1].map((row) => (
                    <div key={row} className="hidden md:grid grid-cols-[40px_3fr_1fr_1fr_1fr_60px] gap-3 px-2 py-3 border-b border-gray-100 last:border-0">
                      <div className="h-3 rounded bg-slate-100 animate-pulse self-center" />
                      <div className="h-9 rounded bg-slate-100 animate-pulse" />
                      <div className="h-9 rounded bg-slate-100 animate-pulse" />
                      <div className="h-9 rounded bg-slate-100 animate-pulse" />
                      <div className="h-9 rounded bg-slate-100 animate-pulse" />
                      <div className="h-9 rounded bg-slate-100 animate-pulse" />
                    </div>
                  ))}
                  {/* Mobile rows */}
                  <div className="md:hidden space-y-3 p-3">
                    {[0, 1].map((row) => (
                      <div key={row} className="border border-gray-100 rounded-lg p-4 space-y-3">
                        <div className="h-6 rounded bg-slate-100 animate-pulse" />
                        <div className="h-9 rounded bg-slate-100 animate-pulse" />
                        <div className="grid grid-cols-2 gap-2.5">
                          <div className="h-9 rounded bg-slate-100 animate-pulse" />
                          <div className="h-9 rounded bg-slate-100 animate-pulse" />
                        </div>
                        <div className="h-9 rounded bg-slate-100 animate-pulse" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="w-24 h-8 rounded bg-slate-100 animate-pulse" />
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-4 space-y-5">
              {/* Summary Card */}
              <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-20 h-3 rounded bg-slate-100 animate-pulse" />
                  <div className="w-24 h-3 rounded bg-slate-100 animate-pulse" />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="w-20 h-3 rounded bg-slate-100 animate-pulse" />
                  <div className="flex items-center gap-1.5">
                    <div className="w-20 h-8 rounded bg-slate-100 animate-pulse" />
                    <div className="w-24 h-8 rounded bg-slate-100 animate-pulse" />
                  </div>
                </div>
                <hr className="border-gray-100" />
                <div className="flex items-center justify-between">
                  <div className="w-24 h-4 rounded bg-slate-100 animate-pulse" />
                  <div className="w-28 h-5 rounded bg-[#F95F07]/15 animate-pulse" />
                </div>
                <div className="bg-gray-50/80 border border-gray-100 rounded-lg p-3.5 space-y-2">
                  <div className="w-28 h-3 rounded bg-slate-100 animate-pulse" />
                  <div className="w-full h-3 rounded bg-slate-100 animate-pulse" />
                  <div className="w-3/4 h-3 rounded bg-slate-100 animate-pulse" />
                </div>
              </div>

              {/* Terms & Conditions Card */}
              <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-5">
                <div className="pb-4 border-b border-gray-100">
                  <div className="w-40 h-4 rounded bg-slate-100 animate-pulse" />
                </div>
                <div className="space-y-3">
                  <div className="w-24 h-3 rounded bg-slate-100 animate-pulse" />
                  <div className="w-full h-9 rounded bg-slate-100 animate-pulse" />
                </div>
                <div className="space-y-3 pt-3.5">
                  <div className="w-36 h-3 rounded bg-slate-100 animate-pulse" />
                  <div className="w-full h-32 rounded bg-slate-50 animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="flex-1 sm:w-20 h-9 rounded-lg bg-slate-100 animate-pulse" />
              <div className="flex-1 sm:w-20 h-9 rounded-lg bg-[#F95F07]/15 animate-pulse" />
            </div>
            <div className="w-full sm:w-40 h-10 rounded-lg bg-[#F95F07]/20 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
