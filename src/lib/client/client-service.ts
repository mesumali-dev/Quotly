import { sanityClient } from "@/sanity/lib/sanityClient";
import type { clientsType } from "@/types/clientTypes";

export interface GetClientsOptions {
  limit?: number;
  search?: string;
}

// <======< Fetch Clients >======>
export async function getClients(options: GetClientsOptions = {}): Promise<clientsType[]> {
  const { limit, search } = options;

  let query = `*[_type == "addClient"]`;

  const filters: string[] = [];
  const params: Record<string, unknown> = {};

  if (search && search.trim()) {
    filters.push(`(clientName match $search || clientType match $search || clientPhone match $search || clientAddress match $search || clientEmail match $search)`);
    params.search = `*${search.trim()}*`;
  }

  if (filters.length > 0) {
    query += `[${filters.join(" && ")}]`;
  }

  query += ` | order(_createdAt desc)`;

  if (limit && limit > 0) {
    query += `[0...${limit}]`;
  }

  const data = await sanityClient.fetch<clientsType[]>(query, params);
  return data || [];
}
