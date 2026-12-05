import { defineField, defineType } from "sanity";

export const AddPurchaseOrder = defineType({
  name: "addPurchaseOrder",
  title: "Add Purchase Order",
  type: "document",
  fields: [
    defineField({
      name: "poHeading",
      title: "PO Heading",
      type: "string",
    }),
    defineField({
      name: "poNumber",
      title: "PO Number",
      type: "string",
    }),
    defineField({
      name: "issueDate",
      title: "Issue Date",
      type: "date",
      options: {
        dateFormat: "DD-MM-YYYY",
      },
    }),
    defineField({
      name: "deliveryDate",
      title: "Delivery Date",
      type: "date",
      options: {
        dateFormat: "DD-MM-YYYY",
      },
    }),
    defineField({
      name: "currency",
      title: "Currency",
      type: "string",
      options: {
        list: [
          { title: "AED (UAE Dirham)", value: "AED" },
          { title: "PKR (Pakistani Rupee)", value: "PKR" },
        ],
      },
      initialValue: "AED",
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Pending", value: "Pending" },
          { title: "Approved", value: "Approved" },
          { title: "Received", value: "Received" },
          { title: "Cancelled", value: "Cancelled" },
        ],
      },
      initialValue: "Pending",
    }),

    // Vendor / Supplier Info
    defineField({
      name: "vendor",
      title: "Vendor Details",
      type: "object",
      fields: [
        defineField({ name: "name", title: "Vendor Name", type: "string" }),
        defineField({ name: "contact", title: "Vendor Contact", type: "string" }),
        defineField({ name: "email", title: "Vendor Email", type: "string" }),
        defineField({ name: "company", title: "Vendor Company", type: "string" }),
        defineField({ name: "trn", title: "Tax / TRN Number", type: "string" }),
        defineField({ name: "address", title: "Vendor Address", type: "text", rows: 2 }),
      ],
    }),

    // Items
    defineField({
      name: "items",
      title: "Items",
      type: "array",
      of: [
        {
          name: "purchaseOrderItem",
          type: "object",
          title: "Purchase Order Item",
          fields: [
            defineField({
              name: "itemName",
              title: "Item Name",
              type: "string",
            }),
            defineField({
              name: "itemDescription",
              title: "Item Description",
              type: "text",
              rows: 2,
            }),
            defineField({
              name: "itemRate",
              title: "Item Rate",
              type: "number",
            }),
            defineField({
              name: "itemQty",
              title: "Item Quantity",
              type: "number",
            }),
            defineField({
              name: "itemAmount",
              title: "Item Amount",
              type: "number",
            }),
          ],
        },
      ],
    }),

    // VAT Fields (Dubai)
    defineField({
      name: "vat",
      title: "VAT",
      type: "object",
      fields: [
        defineField({
          name: "isApplied",
          title: "Apply VAT?",
          type: "boolean",
        }),
        defineField({
          name: "percentage",
          title: "VAT Percentage",
          type: "string",
        }),
        defineField({
          name: "vatAmount",
          title: "VAT Amount",
          type: "number",
        }),
      ],
    }),

    // Terms
    defineField({
      name: "poConditions",
      title: "Purchase Order Conditions",
      type: "text",
    }),

    // Totals
    defineField({
      name: "totals",
      title: "Totals",
      type: "object",
      fields: [
        defineField({
          name: "subTotal",
          title: "Sub Total",
          type: "number",
        }),
        defineField({
          name: "vatAmount",
          title: "VAT Amount",
          type: "number",
        }),
        defineField({
          name: "grandTotal",
          title: "Grand Total",
          type: "number",
        }),
      ],
    }),
  ],
});
