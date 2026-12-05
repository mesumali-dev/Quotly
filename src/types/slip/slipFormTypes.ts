import type { SlipType } from "../slipTypes";

export type SlipPaymentOption = "Full" | "Partial" | "Unpaid";

export interface SlipPayload {
  _id?: string;
  invoiceId?: string;
  relatedInvoice?: string;
  slipNumber: string;
  refInvoiceNumber: string;
  paymentDate: string;
  payerName: string;
  payerContact: string;
  paymentMode: string;
  totalAmount: number;
  totalReceived: number;
  lastReceived: number;
  pendingAmount: number;
  paymentPurpose: string;
  paymentOption: string;
}

export interface SlipActionResult<TData = SlipType> {
  success: boolean;
  message?: string;
  data?: TData;
}
