import { sanityClient } from "@/sanity/lib/sanityClient";
import type { InvoiceTypes } from "@/types/invoiceTypes";

export interface GetInvoicesOptions {
  limit?: number;
  fromDate?: string;
  toDate?: string;
  search?: string;
}

// <======< Fetch Invoices >======>
export async function getInvoices(options: GetInvoicesOptions = {}): Promise<InvoiceTypes[]> {
  const { limit, fromDate, toDate, search } = options;

  let query = `*[_type == "addInvoice"]`;

  const filters: string[] = [];
  const params: Record<string, unknown> = {};

  if (fromDate) {
    filters.push(`issueDate >= $fromDate`);
    params.fromDate = fromDate;
  }
  if (toDate) {
    filters.push(`issueDate <= $toDate`);
    params.toDate = toDate;
  }
  if (search && search.trim()) {
    filters.push(`(invoiceNumber match $search || client.name match $search || client.company match $search || invoiceHeading match $search || client.email match $search)`);
    params.search = `*${search.trim()}*`;
  }

  if (filters.length > 0) {
    query += `[${filters.join(" && ")}]`;
  }

  query += ` | order(_createdAt desc)`;

  if (limit && limit > 0) {
    query += `[0...${limit}]`;
  }

  const data = await sanityClient.fetch<InvoiceTypes[]>(query, params);
  return data || [];
}
