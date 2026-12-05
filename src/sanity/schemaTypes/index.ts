import { type SchemaTypeDefinition } from "sanity";
import { AddQuotation } from "./schemas/quotation/addQuotation";
import AddClient from "./schemas/client/AddClient";
import { AddInvoice } from "./schemas/invoice/addInvoice";
import { addSlip } from "./schemas/slip/addSlip";
import { companySettings } from "./schemas/settings/companySettings";
import { termsConditions } from "./schemas/settings/termsConditions";
import { AddPurchaseOrder } from "./schemas/purchaseOrder/addPurchaseOrder";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [AddQuotation, AddClient, AddInvoice, addSlip, companySettings, termsConditions, AddPurchaseOrder],
};
