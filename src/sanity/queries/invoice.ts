import { sanityClient } from "@/sanity/lib/sanityClient";
import { getInvoices, type GetInvoicesOptions } from "@/lib/invoice/invoice-service";
import type { InvoiceTypes } from "@/types/invoiceTypes";
import type { clientsType } from "@/types/clientTypes";
import type { CompanySettings } from "@/types/settingsTypes";

const SLIPS_QUERY = `*[_type == "addSlip"]`;
const CLIENTS_QUERY = `*[_type == "addClient"]`;
const COMPANY_SETTINGS_QUERY = `*[_type == "companySettings"][0]`;

export async function fetchInvoices(options?: GetInvoicesOptions): Promise<InvoiceTypes[]> {
  return getInvoices(options);
}

/** Slips are needed to compute outstanding balance in the convert-to-slip dialog. */
export async function fetchSlipsForInvoices(): Promise<Record<string, unknown>[]> {
  const data = await sanityClient.fetch<Record<string, unknown>[]>(SLIPS_QUERY);
  return data || [];
}

export async function fetchClients(): Promise<clientsType[]> {
  const data = await sanityClient.fetch<clientsType[]>(CLIENTS_QUERY);
  return data || [];
}

export async function fetchCompanySettings(): Promise<CompanySettings | undefined> {
  const data = await sanityClient.fetch<CompanySettings | null>(COMPANY_SETTINGS_QUERY);
  return data ?? undefined;
}

export function computeNextInvoiceNumber(invoices: InvoiceTypes[]): string {
  if (!invoices || invoices.length === 0) return "INV-0001";
  const max = Math.max(
    ...invoices.map((inv) => {
      const num = parseInt((inv.invoiceNumber || "0").replace(/[^\d]/g, ""), 10);
      return Number.isNaN(num) ? 0 : num;
    }),
  );
  return `INV-${String(max + 1).padStart(4, "0")}`;
}
