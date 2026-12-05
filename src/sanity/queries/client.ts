import { sanityClient } from "@/sanity/lib/sanityClient";
import { getClients, type GetClientsOptions } from "@/lib/client/client-service";
import type { clientsType } from "@/types/clientTypes";

export async function fetchClients(options?: GetClientsOptions): Promise<clientsType[]> {
  return getClients(options);
}
