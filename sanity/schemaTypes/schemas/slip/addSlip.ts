import { defineType, defineField } from "sanity";

export const addSlip = defineType({
  name: "addSlip",
  title: "Payment Slip",
  type: "document",
  fields: [
    defineField({
      name: "slipNumber",
      title: "Slip Number",
      type: "string",
    }),
    defineField({
      name: "refInvoiceNumber",
      title: "Invoice Reference Number",
      type: "string",
    }),
    defineField({
      name: "paymentDate",
      title: "Payment Date",
      type: "date",
      options: {
        dateFormat: "YYYY-MM-DD",
      },
    }),
    defineField({
      name: "payerName",
      title: "Payer Name",
      type: "string",
    }),
    defineField({
      name: "payerContact",
      title: "Payer Contact",
      type: "string",
    }),
    defineField({
      name: "paymentMode",
      title: "Payment Mode",
      type: "string",
      options: {
        list: [
          { title: "Cash", value: "Cash" },
          { title: "Bank Transfer", value: "Bank" },
          { title: "Cheque", value: "Cheque" },
          { title: "Online Transfer", value: "Online" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "totalAmount",
      title: "Total Amount",
      type: "number",
    }),
    defineField({
      name: "totalReceived",
      title: "Total Received",
      type: "number",
    }),
    defineField({
      name: "lastReceived",
      title: "Last Received",
      type: "number",
    }),
    defineField({
      name: "pendingAmount",
      title: "Pending Amount",
      type: "number",
    }),
    defineField({
      name: "paymentPurpose",
      title: "Payment Purpose",
      type: "text",
    }),
    defineField({
      name: "paymentOption",
      title: "Payment Option",
      type: "string",
    }),
  ],
});
