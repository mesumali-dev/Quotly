export interface CompanySettings {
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
