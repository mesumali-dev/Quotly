import { defineField, defineType } from "sanity";

export default defineType({
  name: "connectorKey",
  title: "Connector API Keys",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Connection Name", type: "string" }),
    defineField({ name: "platform", title: "Platform", type: "string" }),
    defineField({ name: "keyPrefix", title: "Key Prefix", type: "string" }),
    defineField({ name: "keyHash", title: "Key Hash", type: "string" }),
    defineField({ name: "isActive", title: "Active", type: "boolean", initialValue: true }),
    defineField({ name: "scopes", title: "Scopes", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "createdAt", title: "Created At", type: "datetime" }),
    defineField({ name: "lastUsedAt", title: "Last Used At", type: "datetime" }),
  ],
});
