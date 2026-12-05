import type { PurchaseOrderStatus, PurchaseOrderTypes } from "../purchaseOrderTypes";

export interface PurchaseOrderFormItem {
  productId: string;
  productName: string;
  productDescription?: string;
  productRate: string;
  productQty: string;
  productAmount: string;
}

export interface PurchaseOrderFormTotals {
  subTotal: number;
  vatAmount?: number;
  grandTotal: number;
}

export interface PurchaseOrderPayload {
  _id?: string;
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
  items: Array<{
    _key: string;
    itemName: string;
    itemDescription?: string;
    itemRate: number;
    itemQty: number;
    itemAmount: number;
  }>;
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

export interface PurchaseOrderActionResult<TData = PurchaseOrderTypes> {
  success: boolean;
  message?: string;
  data?: TData;
}
