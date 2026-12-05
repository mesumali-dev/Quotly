export interface Item {
  productId: string;
  productName: string;
  productDescription?: string;
  productRate: string;
  productQty: string;
  productAmount: string;
}

export interface QuotationTypes {
  _id: string;
  quotationHeading: string;
  quotationNumber: string;
  issueDate: string;
  validTill: string;
  currency?: "AED" | "PKR";
  client: {
    name: string;
    company: string;
    contact: string;
    address: string;
    email?: string;
  };
  items: {
    _key: string;
    itemName: string;
    itemDescription?: string;
    itemRate: number;
    itemQty: number;
    itemAmount: number;
  }[];
  quotationConditions: string;
  vat?: {
    isApplied: boolean;
    percentage: string;
    vatAmount: number;
  };
  tax: {
    isApplied: boolean;
    percentage: string;
    taxAmount: number;
  };
  totals: {
    subTotal: number;
    vatAmount?: number;
    taxAmount?: number;
    grandTotal: number;
  };
}

export type QuotationItem = QuotationTypes["items"][number];

import { CompanySettings } from "./settingsTypes";

export interface QuotationPDFProps {
  data: QuotationTypes;
  company?: CompanySettings;
}
