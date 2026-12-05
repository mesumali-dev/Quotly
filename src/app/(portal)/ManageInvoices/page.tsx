import ManageInvoicesClient from "@/components/Invoice/ManageInvoicesClient";
import { fetchClients, fetchCompanySettings, fetchInvoices, fetchSlipsForInvoices } from "@/sanity/queries/invoice";
import { fetchTerms } from "@/sanity/queries/terms";

export const revalidate = 0;

export default async function ManageInvoicesPage() {
  const [invoices, clients, companySettings, slips, terms] = await Promise.all([fetchInvoices(), fetchClients(), fetchCompanySettings(), fetchSlipsForInvoices(), fetchTerms()]);

  return <ManageInvoicesClient initialInvoices={invoices} clients={clients} companySettings={companySettings} slips={slips} terms={terms} />;
}
