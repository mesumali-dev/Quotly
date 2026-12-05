import { sanityClient } from "@/sanity/lib/sanityClient";
import type { SlipType } from "@/types/slipTypes";

export interface GetSlipsOptions {
  limit?: number;
  fromDate?: string;
  toDate?: string;
  search?: string;
}

// <======< Fetch Slips >======>
export async function getSlips(options: GetSlipsOptions = {}): Promise<SlipType[]> {
  const { limit, fromDate, toDate, search } = options;

  let query = `*[_type == "addSlip"]`;

  const filters: string[] = [];
  const params: Record<string, unknown> = {};

  if (fromDate) {
    filters.push(`paymentDate >= $fromDate`);
    params.fromDate = fromDate;
  }
  if (toDate) {
    filters.push(`paymentDate <= $toDate`);
    params.toDate = toDate;
  }
  if (search && search.trim()) {
    filters.push(`(slipNumber match $search || payerName match $search || payerContact match $search || refInvoiceNumber match $search || paymentPurpose match $search)`);
    params.search = `*${search.trim()}*`;
  }

  if (filters.length > 0) {
    query += `[${filters.join(" && ")}]`;
  }

  query += ` | order(_createdAt desc)`;

  if (limit && limit > 0) {
    query += `[0...${limit}]`;
  }

  const data = await sanityClient.fetch<SlipType[]>(query, params);
  return data || [];
}
