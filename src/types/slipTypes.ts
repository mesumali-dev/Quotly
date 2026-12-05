export interface SlipType {
  _id: string;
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
  paymentOption?: string;
}
