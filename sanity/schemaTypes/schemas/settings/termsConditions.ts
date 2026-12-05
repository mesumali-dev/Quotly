import { defineField, defineType } from "sanity";

export const termsConditions = defineType({
  name: "termsConditions",
  title: "Terms & Conditions",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "e.g., Payment Terms, Delivery Policy, etc.",
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      description: "Display order (1, 2, 3...)",
    }),
    defineField({
      name: "content",
      title: "Content",
      type: "text",
      description: "The body of the terms (supports HTML for basic formatting)",
    }),
  ],
});
