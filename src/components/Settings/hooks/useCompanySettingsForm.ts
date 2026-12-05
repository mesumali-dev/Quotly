"use client";

import { useCallback, useState } from "react";
import type { CompanySettingsPayload } from "@/types/settings";
import type { CompanySettings } from "@/types/settingsTypes";

interface UseCompanySettingsFormOptions {
  initial?: CompanySettings;
}

export function useCompanySettingsForm({ initial }: UseCompanySettingsFormOptions = {}) {
  const [companyName, setCompanyName] = useState(initial?.companyName ?? "");
  const [contactNumber, setContactNumber] = useState(initial?.contactNumber ?? "");
  const [secondaryContactNumber, setSecondaryContactNumber] = useState(initial?.secondaryContactNumber ?? "");
  const [email, setEmail] = useState(initial?.email ?? "");
  const [website, setWebsite] = useState(initial?.website ?? "");
  const [address, setAddress] = useState(initial?.address ?? "");
  const [secondaryAddress, setSecondaryAddress] = useState(initial?.secondaryAddress ?? "");
  const [defaultVatTax, setDefaultVatTax] = useState<number | string>(initial?.defaultVatTax ?? "");
  const [defaultCurrency, setDefaultCurrency] = useState<"AED" | "PKR">(initial?.defaultCurrency ?? "AED");

  const buildPayload = useCallback(
    (): CompanySettingsPayload => ({
      companyName,
      contactNumber,
      secondaryContactNumber,
      email,
      website,
      address,
      secondaryAddress,
      defaultVatTax: defaultVatTax !== "" ? Number(defaultVatTax) : undefined,
      defaultCurrency,
    }),
    [companyName, contactNumber, secondaryContactNumber, email, website, address, secondaryAddress, defaultVatTax, defaultCurrency],
  );

  return {
    companyName,
    setCompanyName,
    contactNumber,
    setContactNumber,
    secondaryContactNumber,
    setSecondaryContactNumber,
    email,
    setEmail,
    website,
    setWebsite,
    address,
    setAddress,
    secondaryAddress,
    setSecondaryAddress,
    defaultVatTax,
    setDefaultVatTax,
    defaultCurrency,
    setDefaultCurrency,
    buildPayload,
  };
}

export type UseCompanySettingsFormReturn = ReturnType<typeof useCompanySettingsForm>;
