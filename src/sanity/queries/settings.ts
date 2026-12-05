import { sanityClient } from "@/sanity/lib/sanityClient";
import type { CompanySettings } from "@/types/settingsTypes";

const COMPANY_SETTINGS_QUERY = `*[_type == "companySettings"][0]`;

export async function fetchCompanySettings(): Promise<CompanySettings | undefined> {
  const data = await sanityClient.fetch<CompanySettings | null>(COMPANY_SETTINGS_QUERY);
  return data ?? undefined;
}
