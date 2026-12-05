import type { CompanySettings } from "../settingsTypes";

export interface CompanySettingsPayload {
  companyName: string;
  contactNumber: string;
  secondaryContactNumber?: string;
  email: string;
  website?: string;
  address: string;
  secondaryAddress?: string;
  defaultVatTax?: number;
  defaultCurrency?: "AED" | "PKR";
}

export interface CompanySettingsActionResult<TData = CompanySettings> {
  success: boolean;
  message?: string;
  data?: TData;
}
