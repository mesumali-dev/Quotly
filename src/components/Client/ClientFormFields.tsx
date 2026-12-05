"use client";

import { InputField, SelectField, TextAreaField } from "@/components/common/ui";
import type { UseClientFormReturn } from "./logic";

interface ClientFormFieldsProps {
  form: UseClientFormReturn;
}

export default function ClientFormFields({ form }: ClientFormFieldsProps) {
  const { clientName, setClientName, clientAddress, setClientAddress, clientPhone, setClientPhone, clientEmail, setClientEmail, clientType, setClientType, customClientType, setCustomClientType } = form;

  return (
    <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
      <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100">
        <div className="w-8 h-8 rounded-lg bg-[#F95F07]/10 border border-[#F95F07]/15 flex items-center justify-center shrink-0">
          <svg className="w-4 h-4 text-[#F95F07]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h3 className="text-base font-bold text-[#050403] tracking-wide capitalize">Client Details</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="clientName" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
            Client Name
          </label>
          <InputField id="clientName" placeholder="Enter client name..." value={clientName} onChange={(e) => setClientName(e.target.value)} focusColor="orange" />
        </div>
        <div className="space-y-2">
          <label htmlFor="clientPhone" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
            Phone Number
          </label>
          <InputField id="clientPhone" type="tel" placeholder="Enter mobile number..." value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} focusColor="orange" />
        </div>
        <div className="space-y-2">
          <label htmlFor="clientEmail" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
            Email Address
          </label>
          <InputField id="clientEmail" type="email" placeholder="Enter email address..." value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} focusColor="orange" />
        </div>
        <div className="space-y-2">
          <label htmlFor="clientType" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
            Client Company Type
          </label>
          <SelectField
            id="clientType"
            value={clientType}
            options={[
              { value: "Self", label: "Self" },
              { value: "Organization", label: "Organization" },
              { value: "Company", label: "Company" },
              { value: "custom", label: "Custom" },
            ]}
            placeholder="Select client type..."
            onChange={(e) => setClientType(e.target.value)}
            focusColor="orange"
          />
        </div>
        {clientType === "custom" && (
          <div className="space-y-2 sm:col-span-2">
            <label htmlFor="customClientType" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
              Enter Custom Client Type
            </label>
            <InputField id="customClientType" placeholder="Type here..." value={customClientType} onChange={(e) => setCustomClientType(e.target.value)} focusColor="orange" />
          </div>
        )}
        <div className="space-y-2 sm:col-span-2">
          <label htmlFor="clientAddress" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
            Address
          </label>
          <TextAreaField id="clientAddress" placeholder="Enter address here..." value={clientAddress} onChange={(e) => setClientAddress(e.target.value)} rows={3} focusColor="orange" />
        </div>
      </div>
    </div>
  );
}
