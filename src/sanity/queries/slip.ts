import { sanityClient } from "@/sanity/lib/sanityClient";
import { getSlips, type GetSlipsOptions } from "@/lib/slip/slip-service";
import type { SlipType } from "@/types/slipTypes";
import type { CompanySettings } from "@/types/settingsTypes";

const COMPANY_SETTINGS_QUERY = `*[_type == "companySettings"][0]`;

export async function fetchSlips(options?: GetSlipsOptions): Promise<SlipType[]> {
  return getSlips(options);
}

export async function fetchCompanySettings(): Promise<CompanySettings | undefined> {
  const data = await sanityClient.fetch<CompanySettings | null>(COMPANY_SETTINGS_QUERY);
  return data ?? undefined;
}

export function computeNextSlipNumber(slips: SlipType[]): string {
  if (!slips || slips.length === 0) return "SLIP-0001";
  const max = Math.max(
    ...slips.map((s) => {
      const num = parseInt((s.slipNumber || "0").replace(/[^\d]/g, ""), 10);
      return Number.isNaN(num) ? 0 : num;
    }),
  );
  return `SLIP-${String(max + 1).padStart(4, "0")}`;
}
