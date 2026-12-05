export interface Item {
  productId: string;
  productName: string;
  productDescription?: string;
  productRate: string;
  productQty: string;
  productAmount: string;
}

export interface InvoiceTypes {
  _id: string;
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
  items: {
    _key: string;
    itemName: string;
    itemDescription?: string;
    itemRate: number;
    itemQty: number;
    itemAmount: number;
  }[];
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
  relatedQuotation?: string;
  quotationId?: string;
  totalReceived?: number;
  receivedAmount?: number;
}

export type InvoiceItem = InvoiceTypes["items"][number];

import { CompanySettings } from "./settingsTypes";

export interface InvoicePDFProps {
  data: InvoiceTypes;
  company?: CompanySettings;
  slips?: Record<string, unknown>[];
  totalReceived?: number;
}
