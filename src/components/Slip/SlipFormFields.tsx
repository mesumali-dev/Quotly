"use client";

import { InputField, TextAreaField, SelectField } from "@/components/common/ui";
import type { UseSlipFormReturn } from "./logic";

interface SlipFormFieldsProps {
  form: UseSlipFormReturn;
}

export default function SlipFormFields({ form }: SlipFormFieldsProps) {
  const { slipNumber, setSlipNumber, refInvoiceNumber, setRefInvoiceNumber, paymentDate, setPaymentDate, payerName, setPayerName, payerContact, setPayerContact, paymentMode, setPaymentMode, paymentPurpose, setPaymentPurpose, paymentOption, setPaymentOption, totalAmount, totalReceived, lastReceived, pendingAmount, handleTotalAmountChange, handleLastReceivedChange, handleTotalReceivedChange, isReceivedReadOnly } = form;

  const readOnlyClass = isReceivedReadOnly ? "bg-gray-50 border-gray-200" : "";

  return (
    <>
      {/* Card 1: Slip Details */}
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg bg-[#F95F07]/10 border border-[#F95F07]/15 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-[#F95F07]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-base font-bold text-[#050403] tracking-wide capitalize">Slip Details</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label htmlFor="slipNumber" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
              Slip Number
            </label>
            <InputField id="slipNumber" placeholder="Enter Slip Number" value={slipNumber} onChange={(e) => setSlipNumber(e.target.value)} focusColor="orange" />
          </div>
          <div className="space-y-2">
            <label htmlFor="invoiceRef" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
              Invoice Reference No.
            </label>
            <InputField id="invoiceRef" placeholder="Enter Invoice Number" value={refInvoiceNumber} onChange={(e) => setRefInvoiceNumber(e.target.value)} focusColor="orange" />
          </div>
          <div className="space-y-2">
            <label htmlFor="paymentDate" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
              Payment Date
            </label>
            <InputField id="paymentDate" type="date" value={paymentDate} onChange={(e) => setPaymentDate(e.target.value)} focusColor="orange" />
          </div>
        </div>
      </div>

      {/* Card 2: Payer Details */}
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg bg-[#F95F07]/10 border border-[#F95F07]/15 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-[#F95F07]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h3 className="text-base font-bold text-[#050403] tracking-wide capitalize">Payer Details</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="payerName" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
              Payer Name
            </label>
            <InputField id="payerName" placeholder="Enter Payer Name" value={payerName} onChange={(e) => setPayerName(e.target.value)} focusColor="orange" />
          </div>
          <div className="space-y-2">
            <label htmlFor="payerContact" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
              Contact Number
            </label>
            <InputField id="payerContact" type="tel" placeholder="Enter Contact Number" value={payerContact} onChange={(e) => setPayerContact(e.target.value)} focusColor="orange" />
          </div>
        </div>
      </div>

      {/* Card 3: Payment Details */}
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg bg-[#F95F07]/10 border border-[#F95F07]/15 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-[#F95F07]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <h3 className="text-base font-bold text-[#050403] tracking-wide capitalize">Payment Details</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="space-y-2">
            <label htmlFor="paymentOption" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
              Payment Option
            </label>
            <SelectField
              id="paymentOption"
              options={[
                { value: "Full", label: "Full Payment" },
                { value: "Partial", label: "Partial Payment" },
                { value: "Unpaid", label: "Not Paid" },
              ]}
              placeholder="Select Payment Option"
              value={paymentOption}
              onChange={(e) => setPaymentOption(e.target.value)}
              focusColor="orange"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="paymentMode" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
              Payment Mode
            </label>
            <SelectField
              id="paymentMode"
              options={[
                { value: "Cash", label: "Cash" },
                { value: "Bank", label: "Bank Transfer" },
                { value: "Cheque", label: "Cheque" },
                { value: "Online", label: "Online Transfer" },
              ]}
              placeholder="Select Payment Mode"
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value)}
              focusColor="orange"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="totalAmount" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
              Total Amount
            </label>
            <InputField id="totalAmount" type="number" placeholder="Enter Total Amount" value={totalAmount} onChange={(e) => handleTotalAmountChange(e.target.value)} focusColor="orange" />
          </div>
          <div className="space-y-2">
            <label htmlFor="lastReceived" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
              Received
            </label>
            <InputField id="lastReceived" type="number" placeholder="Enter Received Amount" value={lastReceived} onChange={(e) => handleLastReceivedChange(e.target.value)} readOnly={isReceivedReadOnly} className={readOnlyClass} focusColor="orange" />
          </div>
          <div className="space-y-2">
            <label htmlFor="totalReceived" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
              Total Received
            </label>
            <InputField id="totalReceived" type="number" placeholder="Total Received" value={totalReceived || ""} onChange={(e) => handleTotalReceivedChange(e.target.value)} readOnly={isReceivedReadOnly} className={readOnlyClass} focusColor="orange" />
          </div>
          <div className="space-y-2">
            <label htmlFor="pendingAmount" className="block text-xs font-semibold text-[#050403] tracking-wide capitalize ml-0.5 mb-2">
              Pending Amount
            </label>
            <InputField id="pendingAmount" type="number" placeholder="Pending Amount" value={pendingAmount} className="bg-gray-50 border-gray-200" readOnly focusColor="orange" />
          </div>
        </div>
      </div>

      {/* Card 4: Payment Purpose */}
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg bg-[#F95F07]/10 border border-[#F95F07]/15 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-[#F95F07]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <h3 className="text-base font-bold text-[#050403] tracking-wide capitalize">Payment Purpose</h3>
        </div>
        <TextAreaField id="paymentPurpose" placeholder="Enter purpose/description of payment" value={paymentPurpose} onChange={(e) => setPaymentPurpose(e.target.value)} focusColor="orange" />
      </div>
    </>
  );
}
