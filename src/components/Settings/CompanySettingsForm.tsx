"use client";

import { useState, useTransition } from "react";
import { InputField, TextAreaField, ErrorDialog, SuccessDialog, ConfirmDialog, SaveIcon } from "@/components/common/ui";
import { useCompanySettingsForm } from "./hooks/useCompanySettingsForm";
import { saveCompanySettings } from "@/app/actions/settings";
import type { CompanySettings } from "@/types/settingsTypes";

interface CompanySettingsFormProps {
  initialSettings?: CompanySettings;
}

export default function CompanySettingsForm({ initialSettings }: CompanySettingsFormProps) {
  const [isPending, startTransition] = useTransition();
  const [showSuccess, setShowSuccess] = useState(false);
  const [showConfirmUpdate, setShowConfirmUpdate] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useCompanySettingsForm({ initial: initialSettings });
  const {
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
  } = form;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmUpdate(true);
  };

  const handleConfirmUpdate = () => {
    setShowConfirmUpdate(false);
    setErrorMessage(null);
    const payload = buildPayload();
    startTransition(async () => {
      const res = await saveCompanySettings(payload);
      if (res.success) {
        setShowSuccess(true);
      } else {
        setErrorMessage(res.message ?? "Failed to save settings");
      }
    });
  };

  return (
    <div className="h-full flex flex-col">
      <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col">
        {/* Card 1: Organization Details */}
        <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100">
            <div className="w-8 h-8 rounded-lg bg-[#F95F07]/10 border border-[#F95F07]/15 flex items-center justify-center shrink-0">
              <svg className="w-4 h-4 text-[#F95F07]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-[#050403] tracking-wide capitalize">Organization Details</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="companyName" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
                Company Name
              </label>
              <InputField id="companyName" placeholder="Enter company name..." value={companyName} onChange={(e) => setCompanyName(e.target.value)} focusColor="orange" />
            </div>
            <div className="space-y-2">
              <label htmlFor="contactNumber" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
                Contact Number (Dubai / Primary)
              </label>
              <InputField id="contactNumber" placeholder="+971 4 123 4567" value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} focusColor="orange" />
            </div>
            <div className="space-y-2">
              <label htmlFor="secondaryContactNumber" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
                Contact Number (Pakistan / Secondary)
              </label>
              <InputField id="secondaryContactNumber" placeholder="+92 310 838679" value={secondaryContactNumber ?? ""} onChange={(e) => setSecondaryContactNumber(e.target.value)} focusColor="orange" />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
                Email Address
              </label>
              <InputField id="email" type="email" placeholder="Enter email..." value={email} onChange={(e) => setEmail(e.target.value)} focusColor="orange" />
            </div>
            <div className="space-y-2">
              <label htmlFor="website" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
                Website
              </label>
              <InputField id="website" placeholder="www.example.com" value={website ?? ""} onChange={(e) => setWebsite(e.target.value)} focusColor="orange" />
            </div>
            <div className="space-y-2">
              <label htmlFor="defaultVatTax" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
                Default VAT (%)
              </label>
              <InputField id="defaultVatTax" type="number" placeholder="Enter VAT %..." value={defaultVatTax} onChange={(e) => setDefaultVatTax(e.target.value)} focusColor="orange" />
            </div>
            <div className="space-y-2">
              <label htmlFor="defaultCurrency" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
                Default Currency
              </label>
              <select
                id="defaultCurrency"
                value={defaultCurrency}
                onChange={(e) => setDefaultCurrency(e.target.value as "AED" | "PKR")}
                className="w-full px-3 py-2 rounded bg-white border border-gray-200 text-[#050403] text-sm font-normal tracking-wide transition-all duration-150 focus:border-[#F95F07] focus:ring-1 focus:ring-[#F95F07]/20 focus:outline-none"
              >
                <option value="AED">AED (UAE Dirham)</option>
                <option value="PKR">PKR (Pakistani Rupee)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="address" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
                Address (Dubai / Primary)
              </label>
              <TextAreaField id="address" placeholder="Enter Dubai address..." value={address} onChange={(e) => setAddress(e.target.value)} focusColor="orange" />
            </div>
            <div className="space-y-2">
              <label htmlFor="secondaryAddress" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
                Address (Pakistan / Secondary)
              </label>
              <TextAreaField id="secondaryAddress" placeholder="Enter Pakistan address..." value={secondaryAddress ?? ""} onChange={(e) => setSecondaryAddress(e.target.value)} focusColor="orange" />
            </div>
          </div>
        </div>

        {/* Action Box Container */}
        <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 flex justify-end items-center gap-4 mt-auto">
          <button type="submit" disabled={isPending} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#F95F07] text-white py-2.5 px-5 rounded-lg hover:bg-[#e05506] shadow-[0_4px_14px_rgba(249,95,7,0.22)] transition-all duration-150 text-xs font-semibold capitalize tracking-wider disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none disabled:cursor-not-allowed cursor-pointer">
            <SaveIcon size={16} />
            {isPending ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>

      {showConfirmUpdate && (
        <ConfirmDialog
          title="Update Company Settings"
          message="Save changes to"
          highlightText={companyName ? `${companyName}?` : "company settings?"}
          confirmText="Update"
          cancelText="Cancel"
          onCancel={() => setShowConfirmUpdate(false)}
          onConfirm={handleConfirmUpdate}
        />
      )}
      {showSuccess && <SuccessDialog title="Settings Saved" message="Company settings have been updated successfully." onClose={() => setShowSuccess(false)} />}
      {errorMessage && <ErrorDialog title="Save Failed" message={errorMessage} onClose={() => setErrorMessage(null)} />}
    </div>
  );
}
