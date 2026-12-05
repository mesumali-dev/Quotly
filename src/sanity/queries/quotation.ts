import { sanityClient } from "@/sanity/lib/sanityClient";
import { getQuotations, type GetQuotationsOptions } from "@/lib/quotation/quotation-service";
import type { QuotationTypes } from "@/types/quotationTypes";
import type { clientsType } from "@/types/clientTypes";
import type { CompanySettings } from "@/types/settingsTypes";

const CLIENTS_QUERY = `*[_type == "addClient"]`;
const COMPANY_SETTINGS_QUERY = `*[_type == "companySettings"][0]`;

// <======< Fetch Quotations >======>
export async function fetchQuotations(options?: GetQuotationsOptions): Promise<QuotationTypes[]> {
  return getQuotations(options);
}

// <======< Fetch Clients For Quotation >======>
export async function fetchClientsForQuotation(): Promise<clientsType[]> {
  const data = await sanityClient.fetch<clientsType[]>(CLIENTS_QUERY);
  return data || [];
}

// <======< Fetch Company Settings >======>
export async function fetchCompanySettings(): Promise<CompanySettings | undefined> {
  const data = await sanityClient.fetch<CompanySettings | null>(COMPANY_SETTINGS_QUERY);
  return data ?? undefined;
}

// <======< Compute Next Quotation Number >======>
export function computeNextQuotationNumber(quotations: QuotationTypes[]): string {
  if (!quotations || quotations.length === 0) return "QUO-0001";
  const max = Math.max(
    ...quotations.map((q) => {
      const num = parseInt(q.quotationNumber.replace(/[^\d]/g, ""), 10);
      return Number.isNaN(num) ? 0 : num;
    }),
  );
  return `QUO-${String(max + 1).padStart(4, "0")}`;
}
