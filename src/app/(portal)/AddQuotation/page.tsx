import { ChevronRightIcon } from "@/components/common/ui/icons";
import AddQuotationForm from "@/components/Quotation/AddQuotationForm";
import { computeNextQuotationNumber, fetchClientsForQuotation, fetchQuotations } from "@/sanity/queries/quotation";
import { fetchTerms } from "@/sanity/queries/terms";
import { fetchCompanySettings } from "@/sanity/queries/settings";

export const revalidate = 0;

export default async function AddQuotationPage() {
  const [clients, quotations, terms, companySettings] = await Promise.all([
    fetchClientsForQuotation(),
    fetchQuotations(),
    fetchTerms(),
    fetchCompanySettings(),
  ]);
  const nextQuotationNumber = computeNextQuotationNumber(quotations);

  return (
    <div className="px-4 pt-2.5 pb-4 sm:px-6 sm:pt-4 sm:pb-6 lg:px-8 lg:pt-5 lg:pb-8 space-y-6 lg:space-y-10 min-h-[calc(100vh-56px)] flex flex-col min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-lg sm:text-[22px] font-bold tracking-wide text-[#050403] capitalize">Add Quotation</h2>
          <div className="flex items-center gap-1.5 text-xs text-muted font-medium">
            <span>Dashboard</span>
            <ChevronRightIcon size={10} className="text-gray-400 shrink-0" />
            <span>Quotation</span>
            <ChevronRightIcon size={10} className="text-gray-400 shrink-0" />
            <span className="text-[#050403] font-semibold">Add Quotation</span>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full flex flex-col">
        <AddQuotationForm
          clients={clients}
          nextQuotationNumber={nextQuotationNumber}
          terms={terms}
          defaultVatPercentage={companySettings?.defaultVatTax ?? 5}
          defaultCurrency={companySettings?.defaultCurrency || "PKR"}
        />
      </div>
    </div>
  );
}
