interface TableSkeletonProps {
  rows?: number;
  columns?: number;
  showActionPill?: boolean;
  hasBadgeColumn?: boolean;
  desktopBreakpoint?: "md" | "lg";
}

export default function TableSkeleton({
  rows = 6,
  columns = 7,
  showActionPill = false,
  hasBadgeColumn = false,
  desktopBreakpoint = "md",
}: TableSkeletonProps) {
  const desktopClass = desktopBreakpoint === "lg" ? "hidden lg:block w-full overflow-x-auto" : "hidden md:block w-full overflow-x-auto";
  const mobileClass = desktopBreakpoint === "lg" ? "space-y-4 lg:hidden p-4" : "space-y-4 md:hidden p-4";

  return (
    <>
      {/* Desktop Table Skeleton */}
      <div className={desktopClass}>
        <div className="min-w-200 w-full">
          <div
            className="grid gap-4 px-4 pt-4 pb-3 bg-slate-50/70 border-t border-b border-slate-100"
            style={{ gridTemplateColumns: `40px repeat(${Math.max(columns - 1, 1)}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: columns }).map((_, idx) => (
              <div key={idx} className={`h-3 rounded bg-slate-200/70 animate-pulse ${idx === 0 ? "w-5" : "w-20"}`} />
            ))}
          </div>

          {Array.from({ length: rows }).map((_, rowIdx) => (
            <div
              key={rowIdx}
              className="grid gap-4 px-4 py-3.5 border-b border-slate-100 last:border-0 items-center"
              style={{ gridTemplateColumns: `40px repeat(${Math.max(columns - 1, 1)}, minmax(0, 1fr))` }}
            >
              <div className="w-5 h-3 rounded bg-slate-100 animate-pulse" />
              <div className="w-24 h-3 rounded bg-slate-100 animate-pulse" />
              <div className="w-28 h-3 rounded bg-slate-100 animate-pulse" />
              <div className="w-20 h-3 rounded bg-slate-100 animate-pulse" />
              <div className="w-20 h-3 rounded bg-slate-100 animate-pulse" />
              {hasBadgeColumn && <div className="w-16 h-5 rounded bg-slate-100 animate-pulse" />}
              {columns > (hasBadgeColumn ? 7 : 6) && (
                <div className="flex items-center gap-4">
                  <div className="w-3.5 h-3.5 rounded bg-slate-100 animate-pulse" />
                  <div className="w-3.5 h-3.5 rounded bg-slate-100 animate-pulse" />
                  <div className="w-3.5 h-3.5 rounded bg-slate-100 animate-pulse" />
                </div>
              )}
              {showActionPill ? (
                <div className="w-20 h-7 rounded-lg bg-[#F95F07]/15 animate-pulse" />
              ) : (
                <div className="flex items-center gap-4">
                  <div className="w-3.5 h-3.5 rounded bg-slate-100 animate-pulse" />
                  <div className="w-3.5 h-3.5 rounded bg-slate-100 animate-pulse" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Card Skeleton */}
      <div className={mobileClass}>
        {Array.from({ length: Math.min(rows, 4) }).map((_, idx) => (
          <div key={idx} className="bg-white border border-slate-100 rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-1.5">
                <div className="w-16 h-4 rounded bg-[#F95F07]/15 animate-pulse" />
                <div className="w-28 h-4 rounded bg-slate-100 animate-pulse" />
                <div className="w-20 h-3 rounded bg-slate-100 animate-pulse" />
              </div>
              <div className="space-y-1.5 text-right">
                <div className="w-14 h-3 rounded bg-slate-100 animate-pulse ml-auto" />
                <div className="w-20 h-4 rounded bg-slate-100 animate-pulse ml-auto" />
              </div>
            </div>
            <div className="bg-gray-50/70 rounded-lg p-3 flex items-center gap-3 border border-slate-100">
              <div className="w-8 h-8 rounded-full bg-slate-100 animate-pulse shrink-0" />
              <div className="flex-1 space-y-1.5">
                <div className="w-14 h-2.5 rounded bg-slate-100 animate-pulse" />
                <div className="w-32 h-3 rounded bg-slate-100 animate-pulse" />
              </div>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-slate-100 animate-pulse" />
                <div className="w-8 h-8 rounded-lg bg-slate-100 animate-pulse" />
                <div className="w-8 h-8 rounded-lg bg-slate-100 animate-pulse" />
              </div>
              {showActionPill && <div className="w-20 h-8 rounded-lg bg-[#F95F07]/15 animate-pulse" />}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
