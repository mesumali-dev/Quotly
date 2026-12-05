export default function AuthLoading() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans overflow-hidden relative bg-gray-50">
      <div className="absolute inset-0 bg-gray-50/70 opacity-100 pointer-events-none z-0" />

      {/* ── Left: Branding Skeleton ── */}
      <div className="relative z-10 hidden md:flex w-full md:w-[50%] lg:w-[55%] flex-col items-center justify-center p-8 md:p-14 lg:p-20 border-r border-white/30">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <div className="w-48 h-48 rounded-2xl bg-slate-100 animate-pulse mb-3" />
          {/* Brand text */}
          <div className="w-56 h-8 rounded bg-slate-100 animate-pulse" />
          {/* Divider */}
          <div className="flex items-center justify-center gap-2 mt-3 mb-8">
            <div className="w-12 h-[2px] bg-slate-100 rounded-full animate-pulse" />
            <div className="w-1 h-1 bg-slate-100 rounded-full animate-pulse" />
          </div>
          {/* Tagline */}
          <div className="w-64 h-4 rounded bg-slate-100 animate-pulse mb-2" />
          <div className="w-72 h-3 rounded bg-slate-50 animate-pulse mb-1" />
          <div className="w-56 h-3 rounded bg-slate-50 animate-pulse" />
        </div>
      </div>

      {/* ── Right: Login Card Skeleton ── */}
      <div className="relative z-10 w-full md:w-[50%] lg:w-[45%] flex items-center justify-center p-6 sm:p-10 md:p-14">
        <div className="w-full max-w-[420px] bg-white rounded-xl border border-gray-100 shadow-[0_10px_35px_-10px_rgba(0,0,0,0.04)] p-8 sm:p-10 flex flex-col justify-center">
          {/* Mobile logo header */}
          <div className="flex md:hidden items-center gap-3 mb-8 pb-4 border-b border-gray-100">
            <div className="w-8 h-8 rounded bg-slate-100 animate-pulse" />
            <div className="w-28 h-4 rounded bg-slate-100 animate-pulse" />
          </div>

          {/* Greeting */}
          <div className="mb-6 flex flex-col items-center">
            <div className="w-40 h-6 rounded bg-slate-100 animate-pulse" />
            <div className="w-10 h-[3px] rounded-full bg-slate-100 animate-pulse mt-2 mb-3" />
            <div className="w-48 h-3 rounded bg-slate-50 animate-pulse" />
          </div>

          {/* Form fields */}
          <div className="space-y-4">
            {[0, 1].map((i) => (
              <div key={i} className="space-y-1.5">
                <div className="w-20 h-3 rounded bg-slate-100 animate-pulse ml-0.5" />
                <div className="w-full h-11 rounded-lg bg-slate-100 animate-pulse" />
              </div>
            ))}
          </div>

          {/* Remember/forgot row */}
          <div className="flex items-center justify-between pt-3">
            <div className="flex items-center gap-2.5">
              <div className="w-4 h-4 rounded bg-slate-100 animate-pulse" />
              <div className="w-24 h-3 rounded bg-slate-100 animate-pulse" />
            </div>
            <div className="w-28 h-3 rounded bg-slate-100 animate-pulse" />
          </div>

          {/* Submit button */}
          <div className="pt-3">
            <div className="w-full h-11 rounded-lg bg-primary/20 animate-pulse" />
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-gray-200" />
            <div className="w-4 h-3 rounded bg-slate-100 animate-pulse" />
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Google button */}
          <div className="w-full h-10 rounded-lg bg-slate-100 animate-pulse" />

          {/* Footer trust */}
          <div className="mt-8 pt-5 border-t border-gray-100 flex items-center justify-center gap-2">
            <div className="flex-1 h-px bg-gray-200 max-w-[40px]" />
            <div className="w-3.5 h-3.5 rounded bg-slate-100 animate-pulse" />
            <div className="w-12 h-3 rounded bg-slate-100 animate-pulse" />
            <span className="w-1 h-1 rounded-full bg-gray-300 inline-block" />
            <div className="w-12 h-3 rounded bg-slate-100 animate-pulse" />
            <span className="w-1 h-1 rounded-full bg-gray-300 inline-block" />
            <div className="w-12 h-3 rounded bg-slate-100 animate-pulse" />
            <div className="flex-1 h-px bg-gray-200 max-w-[40px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
