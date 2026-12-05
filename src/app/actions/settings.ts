"use server";

import { revalidatePath } from "next/cache";
import { sanityClient } from "@/sanity/lib/sanityClient";
import type { CompanySettingsPayload, CompanySettingsActionResult } from "@/types/settings";
import type { CompanySettings } from "@/types/settingsTypes";

/** Singleton document id — there is only ever one companySettings record. */
const SETTINGS_DOC_ID = "companySettings";

/** Pages that surface company settings — bump them all when the singleton changes. */
const REVALIDATE_PATHS = ["/CompanySettings", "/ManageQuotations", "/ManageInvoices", "/ManageSlips", "/AddQuotation", "/AddInvoice"];

export async function saveCompanySettings(payload: CompanySettingsPayload): Promise<CompanySettingsActionResult> {
  try {
    const result = await sanityClient.createOrReplace<CompanySettings>({
      _id: SETTINGS_DOC_ID,
      _type: "companySettings",
      companyName: payload.companyName,
      contactNumber: payload.contactNumber,
      secondaryContactNumber: payload.secondaryContactNumber,
      email: payload.email,
      website: payload.website,
      address: payload.address,
      secondaryAddress: payload.secondaryAddress,
      defaultVatTax: payload.defaultVatTax !== undefined ? Number(payload.defaultVatTax) : 5,
      defaultCurrency: payload.defaultCurrency || "PKR",
    });
    for (const path of REVALIDATE_PATHS) revalidatePath(path);
    return { success: true, message: "Settings saved successfully", data: result };
  } catch (error) {
    console.error("saveCompanySettings error:", error);
    return { success: false, message: "Failed to save settings" };
  }
}
