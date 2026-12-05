import { defineField, defineType } from "sanity";

export const companySettings = defineType({
  name: "companySettings",
  title: "Company Settings",
  type: "document",
  fields: [
    defineField({
      name: "companyName",
      title: "Company Name",
      type: "string",
    }),
    defineField({
      name: "contactNumber",
      title: "Contact Number (Dubai / Primary)",
      type: "string",
    }),
    defineField({
      name: "secondaryContactNumber",
      title: "Contact Number (Pakistan / Secondary)",
      type: "string",
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
    }),
    defineField({
      name: "website",
      title: "Website",
      type: "string",
    }),
    defineField({
      name: "address",
      title: "Address (Dubai / Primary)",
      type: "text",
    }),
    defineField({
      name: "secondaryAddress",
      title: "Address (Pakistan / Secondary)",
      type: "text",
    }),
    defineField({
      name: "defaultVatTax",
      title: "Default VAT (%)",
      type: "number",
      description: "Default VAT percentage for quotations and invoices",
      validation: (Rule) => Rule.min(0).max(100),
    }),
    defineField({
      name: "defaultCurrency",
      title: "Default Currency",
      type: "string",
      options: {
        list: [
          { title: "AED (UAE Dirham)", value: "AED" },
          { title: "PKR (Pakistani Rupee)", value: "PKR" },
        ],
      },
      initialValue: "PKR",
    }),
  ],
});
