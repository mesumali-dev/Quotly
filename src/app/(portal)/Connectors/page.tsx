import { headers } from "next/headers";
import { ChevronRightIcon } from "@/components/common/ui";
import ConnectorsHub from "@/components/Connectors/ConnectorsHub";
import { fetchConnectorsData } from "@/sanity/queries/plugin";

export const revalidate = 0;

export default async function ConnectorsPage() {
  const [{ keys, activities }, hdrs] = await Promise.all([fetchConnectorsData(), headers()]);
  const proto = hdrs.get("x-forwarded-proto") || "http";
  const host = hdrs.get("x-forwarded-host") || hdrs.get("host") || "localhost:3000";
  const initialOrigin = `${proto}://${host}`;

  return (
    <div className="px-4 pt-2.5 pb-4 sm:px-6 sm:pt-4 sm:pb-6 lg:px-8 lg:pt-5 lg:pb-8 space-y-6 lg:space-y-10 min-h-[calc(100vh-56px)] flex flex-col min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-lg sm:text-[22px] font-bold tracking-wide text-[#050403] capitalize">
            AI Connectors
          </h2>
          <div className="flex items-center gap-1.5 text-xs text-muted font-medium">
            <span>Dashboard</span>
            <ChevronRightIcon size={10} className="text-gray-400 shrink-0" />
            <span>AI Plugin</span>
            <ChevronRightIcon size={10} className="text-gray-400 shrink-0" />
            <span className="text-[#050403] font-semibold">Connectors</span>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full flex flex-col">
        <ConnectorsHub initialKeys={keys} initialActivities={activities} initialOrigin={initialOrigin} />
      </div>
    </div>
  );
}
