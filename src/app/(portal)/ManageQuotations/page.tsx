import ManageQuotationsClient from "@/components/Quotation/ManageQuotationsClient";
import { fetchClientsForQuotation, fetchCompanySettings, fetchQuotations } from "@/sanity/queries/quotation";
import { fetchTerms } from "@/sanity/queries/terms";

export const revalidate = 0;

export default async function ManageQuotationsPage() {
  const [quotations, clients, companySettings, terms] = await Promise.all([fetchQuotations(), fetchClientsForQuotation(), fetchCompanySettings(), fetchTerms()]);

  return <ManageQuotationsClient initialQuotations={quotations} clients={clients} companySettings={companySettings} terms={terms} />;
}
