import ManageSlipsClient from "@/components/Slip/ManageSlipsClient";
import { fetchCompanySettings, fetchSlips } from "@/sanity/queries/slip";

export const revalidate = 0;

export default async function ManageSlipsPage() {
  const [slips, companySettings] = await Promise.all([fetchSlips(), fetchCompanySettings()]);

  return <ManageSlipsClient initialSlips={slips} companySettings={companySettings} />;
}
