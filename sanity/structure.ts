import type { StructureResolver } from "sanity/structure";

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Company Settings")
        .id("companySettings")
        .child(S.document().schemaType("companySettings").documentId("companySettings")),
      S.divider(),
      ...S.documentTypeListItems().filter((listItem) => !["companySettings"].includes(listItem.getId() || "")),
    ]);

