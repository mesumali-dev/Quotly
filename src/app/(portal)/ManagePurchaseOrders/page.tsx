import ManagePurchaseOrdersClient from "@/components/PurchaseOrder/ManagePurchaseOrdersClient";
import { fetchPurchaseOrders, fetchVendors } from "@/sanity/queries/purchaseOrder";
import { fetchTerms } from "@/sanity/queries/terms";
import { fetchCompanySettings } from "@/sanity/queries/settings";

export const revalidate = 0;

export default async function ManagePurchaseOrdersPage() {
  const [orders, vendors, companySettings, terms] = await Promise.all([
    fetchPurchaseOrders(),
    fetchVendors(),
    fetchCompanySettings(),
    fetchTerms(),
  ]);

  return (
    <ManagePurchaseOrdersClient
      initialOrders={orders}
      vendors={vendors}
      companySettings={companySettings}
      terms={terms}
    />
  );
}
