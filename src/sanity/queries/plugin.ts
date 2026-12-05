import { listConnectorKeys, listPluginActivity } from "@/lib/plugin/plugin-auth-service";
import type { ConnectorKeyPublic, PluginActivityRecord } from "@/types/plugin";

// <======< Fetch Connectors Page Initial Data >======>
export async function fetchConnectorsData(): Promise<{
  keys: ConnectorKeyPublic[];
  activities: PluginActivityRecord[];
}> {
  const [keys, activities] = await Promise.all([listConnectorKeys(), listPluginActivity(25)]);
  return { keys, activities };
}
