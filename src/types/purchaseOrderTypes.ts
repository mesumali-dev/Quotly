import type { CompanySettings } from "./settingsTypes";

export type PurchaseOrderStatus = "Pending" | "Approved" | "Received" | "Cancelled";

export interface PurchaseOrderItem {
  _key: string;
  itemName: string;
  itemDescription?: string;
  itemRate: number;
  itemQty: number;
  itemAmount: number;
}

export interface PurchaseOrderTypes {
  _id: string;
  poHeading: string;
  poNumber: string;
  issueDate: string;
  deliveryDate?: string;
  currency?: "AED" | "PKR";
  status: PurchaseOrderStatus;
  vendor: {
    name: string;
    company?: string;
    contact?: string;
    email?: string;
    trn?: string;
    address?: string;
  };
  items: PurchaseOrderItem[];
  poConditions?: string;
  vat?: {
    isApplied: boolean;
    percentage: string;
    vatAmount: number;
  };
  totals: {
    subTotal: number;
    vatAmount?: number;
    grandTotal: number;
  };
}

export interface PurchaseOrderPDFProps {
  data: PurchaseOrderTypes;
  company?: CompanySettings;
}
