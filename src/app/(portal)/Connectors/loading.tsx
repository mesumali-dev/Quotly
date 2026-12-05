export default function ConnectorsLoading() {
  return (
    <div className="px-4 pt-2.5 pb-4 sm:px-6 sm:pt-4 sm:pb-6 lg:px-8 lg:pt-5 lg:pb-8 space-y-6 lg:space-y-10 min-h-[calc(100vh-56px)] flex flex-col min-w-0">
      <div className="flex flex-col gap-1.5">
        <div className="w-48 h-6 sm:h-7 rounded bg-slate-100 animate-pulse" />
        <div className="w-60 h-3 rounded bg-slate-100 animate-pulse" />
      </div>
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-6 space-y-4">
        <div className="w-56 h-5 rounded bg-slate-100 animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="h-20 rounded-xl bg-slate-100 animate-pulse" />
          <div className="h-20 rounded-xl bg-slate-100 animate-pulse" />
        </div>
      </div>
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-6 space-y-4">
        <div className="w-44 h-5 rounded bg-slate-100 animate-pulse" />
        <div className="h-36 rounded-xl bg-slate-50 animate-pulse" />
      </div>
    </div>
  );
}
