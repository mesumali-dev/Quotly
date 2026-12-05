import { defineField, defineType } from "sanity";

export default defineType({
  name: "pluginActivity",
  title: "AI Plugin Activity",
  type: "document",
  fields: [
    defineField({ name: "toolName", title: "Tool Name", type: "string" }),
    defineField({ name: "platform", title: "Platform", type: "string" }),
    defineField({ name: "resourceType", title: "Resource Type", type: "string" }),
    defineField({ name: "resourceNumber", title: "Resource Number", type: "string" }),
    defineField({ name: "resourceId", title: "Resource ID", type: "string" }),
    defineField({ name: "summary", title: "Summary", type: "string" }),
    defineField({ name: "status", title: "Status", type: "string" }),
    defineField({ name: "createdAt", title: "Created At", type: "datetime" }),
  ],
});
