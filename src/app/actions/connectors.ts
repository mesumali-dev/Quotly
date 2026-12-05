"use server";

import { revalidatePath } from "next/cache";
import {
  deleteConnectorKey,
  generateConnectorKey,
  listConnectorKeys,
  listPluginActivity,
  toggleConnectorKey,
} from "@/lib/plugin/plugin-auth-service";
import type { ConnectorActionResult, ConnectorPlatform, CreatedConnectorKeyResult } from "@/types/plugin";

const CONNECTORS_PATH = "/Connectors";

export async function createConnectorKeyAction(input: {
  name: string;
  platform: ConnectorPlatform;
}): Promise<CreatedConnectorKeyResult> {
  const result = await generateConnectorKey(input);
  if (result.success) {
    revalidatePath(CONNECTORS_PATH);
  }
  return result;
}

export async function toggleConnectorKeyAction(id: string, isActive: boolean): Promise<ConnectorActionResult> {
  const result = await toggleConnectorKey(id, isActive);
  if (result.success) {
    revalidatePath(CONNECTORS_PATH);
  }
  return result;
}

export async function revokeConnectorKeyAction(id: string): Promise<ConnectorActionResult> {
  const result = await deleteConnectorKey(id);
  if (result.success) {
    revalidatePath(CONNECTORS_PATH);
  }
  return result;
}

export async function refreshConnectorsDataAction() {
  const [keys, activities] = await Promise.all([listConnectorKeys(), listPluginActivity(25)]);
  return { success: true, keys, activities };
}
