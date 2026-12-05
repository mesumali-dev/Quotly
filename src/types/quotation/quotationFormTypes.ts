import type { QuotationTypes } from "../quotationTypes";

export interface QuotationFormItem {
  productId: string;
  productName: string;
  productDescription?: string;
  productRate: string;
  productQty: string;
  productAmount: string;
}

export interface QuotationFormTotals {
  subTotal: number;
  vatAmount?: number;
  taxAmount: number;
  grandTotal: number;
}

export interface QuotationPayload {
  _id?: string;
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
  items: Array<{
    _key: string;
    itemName: string;
    itemDescription?: string;
    itemRate: number;
    itemQty: number;
    itemAmount: number;
  }>;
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

export interface QuotationActionResult<TData = QuotationTypes> {
  success: boolean;
  message?: string;
  data?: TData;
}
