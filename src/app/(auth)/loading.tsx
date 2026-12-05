export default function AuthLoading() {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#F9FAFA]">
      {/* Left: Branding Skeleton */}
      <div className="hidden lg:flex lg:w-[50%] min-h-screen flex-col justify-between bg-[#FAF9F7] border-r border-slate-200/70 p-12 xl:p-16">
        <div className="w-40 h-10 rounded-lg bg-slate-200/70 animate-pulse" />
        <div className="max-w-md space-y-5">
          <div className="w-44 h-6 rounded-full bg-[#F95F07]/15 animate-pulse" />
          <div className="space-y-2.5">
            <div className="w-72 h-9 rounded-lg bg-slate-200/70 animate-pulse" />
            <div className="w-56 h-9 rounded-lg bg-[#F95F07]/15 animate-pulse" />
          </div>
          <div className="w-80 h-4 rounded bg-slate-200/60 animate-pulse" />
          <div className="flex gap-2.5 pt-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-28 h-8 rounded-lg bg-white border border-slate-200/70 animate-pulse" />
            ))}
          </div>
        </div>
        <div className="w-full flex justify-between">
          <div className="w-28 h-3 rounded bg-slate-200/60 animate-pulse" />
          <div className="w-36 h-3 rounded bg-slate-200/60 animate-pulse" />
        </div>
      </div>

      {/* Right: Login Card Skeleton */}
      <div className="w-full lg:w-[50%] flex-1 flex items-center justify-center p-5 sm:p-8 lg:p-12 min-h-screen">
        <div className="w-full max-w-105 bg-white rounded-2xl border border-slate-200/80 shadow-[0_14px_40px_-12px_rgba(5,4,3,0.08)] p-6 sm:p-9 space-y-6">
          <div className="flex lg:hidden justify-center pb-5 border-b border-slate-100">
            <div className="w-36 h-9 rounded-lg bg-slate-100 animate-pulse" />
          </div>
          <div className="space-y-2.5">
            <div className="w-40 h-7 rounded bg-slate-100 animate-pulse" />
            <div className="w-9 h-0.5 rounded-full bg-[#F95F07]/40 animate-pulse" />
            <div className="w-52 h-3.5 rounded bg-slate-100 animate-pulse" />
          </div>
          <div className="space-y-4">
            {[0, 1].map((i) => (
              <div key={i} className="space-y-1.5">
                <div className="w-28 h-3 rounded bg-slate-100 animate-pulse" />
                <div className="w-full h-11 rounded-lg bg-slate-100 animate-pulse" />
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-slate-100 animate-pulse" />
            <div className="w-24 h-3 rounded bg-slate-100 animate-pulse" />
          </div>
          <div className="w-full h-11 rounded-lg bg-[#F95F07]/25 animate-pulse" />
          <div className="pt-4 border-t border-slate-100 flex justify-center">
            <div className="w-48 h-3 rounded bg-slate-100 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
