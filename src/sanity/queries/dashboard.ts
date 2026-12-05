import { sanityClient } from "@/sanity/lib/sanityClient";
import type { DashboardRawData } from "@/types/dashboard";
import type { QuotationTypes, InvoiceTypes, SlipType, clientsType } from "@/types";

const QUOTATIONS_QUERY = `*[_type == "addQuotation"]`;
const CLIENTS_QUERY = `*[_type == "addClient"]`;
const INVOICES_QUERY = `*[_type == "addInvoice"]`;
const SLIPS_QUERY = `*[_type == "addSlip"]`;

export async function fetchDashboardData(): Promise<DashboardRawData> {
  const [quotations, clients, invoices, slips] = await Promise.all([sanityClient.fetch<QuotationTypes[]>(QUOTATIONS_QUERY), sanityClient.fetch<clientsType[]>(CLIENTS_QUERY), sanityClient.fetch<InvoiceTypes[]>(INVOICES_QUERY), sanityClient.fetch<SlipType[]>(SLIPS_QUERY)]);

  return {
    quotations: quotations || [],
    clients: clients || [],
    invoices: invoices || [],
    slips: slips || [],
  };
}
