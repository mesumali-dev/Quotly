import type { InvoiceTypes } from "../invoiceTypes";

export interface InvoiceFormItem {
  productId: string;
  productName: string;
  productDescription?: string;
  productRate: string;
  productQty: string;
  productAmount: string;
}

export interface InvoiceFormTotals {
  subTotal: number;
  vatAmount?: number;
  taxAmount: number;
  grandTotal: number;
}

export interface InvoicePayload {
  _id?: string;
  invoiceHeading: string;
  invoiceNumber: string;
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
  invoiceConditions: string;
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

export interface InvoiceActionResult<TData = InvoiceTypes> {
  success: boolean;
  message?: string;
  data?: TData;
}
