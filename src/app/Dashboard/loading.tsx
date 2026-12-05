export default function DashboardLoading() {
  return (
    <div className="px-4 pt-2.5 pb-4 sm:px-6 sm:pt-4 sm:pb-6 lg:px-8 lg:pt-5 lg:pb-8 space-y-6 lg:space-y-10">
      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div className="flex flex-col gap-2">
          <div className="w-52 h-6 rounded bg-slate-100 animate-pulse" />
          <div className="w-36 h-3.5 rounded bg-slate-100 animate-pulse" />
        </div>
        <div className="flex items-center gap-2">
          <div className="w-36 h-9 rounded-md bg-slate-100 animate-pulse" />
          <div className="w-24 h-9 rounded-md bg-slate-100 animate-pulse" />
        </div>
      </div>

      {/* ── Stat Cards (4 cards) ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[{ color: "bg-[#F95F07]/10" }, { color: "bg-lime-500/8" }, { color: "bg-purple-500/8" }, { color: "bg-blue-500/8" }].map((card, i) => (
          <div key={i} className="bg-white rounded-lg p-4 sm:p-6 flex items-center justify-between shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-slate-100/40">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className={`w-10 h-12 rounded-lg ${card.color} animate-pulse`} />
              <div className="space-y-2">
                <div className="w-24 h-3 rounded bg-slate-100 animate-pulse" />
                <div className="w-12 h-6 rounded bg-slate-100 animate-pulse" />
              </div>
            </div>
            <div className="w-5 h-4 rounded bg-slate-50 animate-pulse self-end mb-1" />
          </div>
        ))}
      </div>

      {/* ── Chart + Side Cards ── */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-4 sm:gap-6">
        {/* Financial Chart Card */}
        <div className="bg-white rounded-xl p-5 sm:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-slate-100/90 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="w-40 h-5 rounded bg-slate-100 animate-pulse" />
              <div className="flex items-center gap-5 mt-3">
                {["bg-[#F95F07]", "bg-[#a855f7]", "bg-[#84cc16]"].map((c, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${c} opacity-30 animate-pulse`} />
                    <div className="w-16 h-3 rounded bg-slate-100 animate-pulse" />
                  </div>
                ))}
              </div>
            </div>
            <div className="w-24 h-9 rounded-md bg-slate-100 animate-pulse" />
          </div>
          {/* Chart area */}
          <div className="h-[225px] w-full mt-4 flex items-end justify-between gap-2 px-4">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                <div
                  className="w-full rounded-t bg-slate-100 animate-pulse"
                  style={{
                    height: `${35 + Math.sin(i * 0.8) * 25 + ((i * 17 + 7) % 30)}%`,
                    animationDelay: `${i * 80}ms`,
                  }}
                />
                <div className="w-6 h-2.5 rounded bg-slate-100 animate-pulse" />
              </div>
            ))}
          </div>
        </div>

        {/* Right Side Cards */}
        <div className="flex flex-col sm:flex-row xl:flex-col gap-4">
          {/* Pending Amount Skeleton */}
          <div className="flex-1 bg-white rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-slate-100/90 flex flex-col gap-4">
            <div className="w-32 h-4 rounded bg-slate-100 animate-pulse" />
            <div className="flex items-center gap-4">
              <div className="w-13 h-13 rounded-full bg-[#F95F07]/10 animate-pulse shrink-0" />
              <div className="space-y-2">
                <div className="w-28 h-6 rounded bg-slate-100 animate-pulse" />
                <div className="w-40 h-3 rounded bg-slate-50 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Action Required Skeleton */}
          <div className="flex-1 bg-white rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-slate-100/90 flex flex-col gap-4">
            <div className="w-28 h-4 rounded bg-slate-100 animate-pulse" />
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#F95F07]/10 animate-pulse shrink-0" />
              <div className="w-full space-y-1.5">
                <div className="w-full h-3 rounded bg-slate-100 animate-pulse" />
                <div className="w-3/4 h-3 rounded bg-slate-50 animate-pulse" />
              </div>
            </div>
            <div className="w-full h-10 rounded-lg bg-[#F95F07]/8 animate-pulse mt-1" />
          </div>
        </div>
      </div>

      {/* ── Recent Activities Table Skeleton ── */}
      <div className="bg-white rounded-xl p-5 sm:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-slate-100/90 mt-6 lg:mt-8">
        <div className="flex items-center justify-between mb-5">
          <div className="w-36 h-5 rounded bg-slate-100 animate-pulse" />
          <div className="w-24 h-5 rounded-full bg-slate-50 animate-pulse" />
        </div>
        <hr className="border-slate-100 -mx-5 sm:-mx-6 mb-5" />
        <div className="overflow-x-auto custom-scrollbar -mx-5 sm:-mx-6">
          <div className="inline-block min-w-[600px] sm:min-w-full w-full align-middle">
            {/* Table header */}
            <div className="grid grid-cols-5 gap-4 px-5 sm:px-6 mb-3">
              {["w-12", "w-16", "w-20", "w-14", "w-12"].map((w, i) => (
                <div key={i} className={`${w} h-2.5 rounded bg-slate-100 animate-pulse ${i >= 3 ? "ml-auto" : ""}`} />
              ))}
            </div>
            {/* Table rows */}
            {[...Array(5)].map((_, rowIdx) => (
              <div key={rowIdx} className="grid grid-cols-5 gap-4 px-5 sm:px-6 py-3 border-t border-slate-50" style={{ animationDelay: `${rowIdx * 100}ms` }}>
                <div className="w-16 h-5 rounded-md bg-slate-100 animate-pulse" />
                <div className="w-20 h-3.5 rounded bg-slate-100 animate-pulse self-center" />
                <div className="w-24 h-3.5 rounded bg-slate-100 animate-pulse self-center" />
                <div className="w-18 h-3.5 rounded bg-slate-100 animate-pulse self-center ml-auto" />
                <div className="w-20 h-3.5 rounded bg-slate-100 animate-pulse self-center ml-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
