"use client";

import { IoClose } from "react-icons/io5";
import { InputField, SelectField, TextAreaField, TrashIcon } from "@/components/common/ui";
import RichTextEditor from "@/components/common/RichTextEditor";
import TermSelector from "@/components/common/TermSelector";
import { numberToWords } from "@/utils";
import type { UseQuotationFormReturn } from "./logic";
import type { QuotationFormItem } from "@/types/quotation";
import type { clientsType } from "@/types/clientTypes";
import type { Term } from "@/sanity/queries/terms";

interface QuotationFormFieldsProps {
  form: UseQuotationFormReturn;
  filteredSuggestions: clientsType[];
  onClientNameChange: (value: string) => void;
  onSelectSuggestion: (client: clientsType) => void;
  onClearSuggestions: () => void;
  terms?: Term[];
}

export default function QuotationFormFields({ form, filteredSuggestions, onClientNameChange, onSelectSuggestion, onClearSuggestions, terms }: QuotationFormFieldsProps) {
  const {
    quotationHeading,
    setQuotationHeading,
    quotationNumber,
    setQuotationNumber,
    currency,
    setCurrency,
    issueDate,
    setIssueDate,
    validTill,
    setValidTill,
    clientName,
    clientCompany,
    setClientCompany,
    clientContact,
    setClientContact,
    clientAddress,
    setClientAddress,
    clientEmail,
    setClientEmail,
    quotationConditions,
    setQuotationConditions,
    isVatApplied,
    setIsVatApplied,
    vatPercentage,
    setVatPercentage,
    isTaxApplied,
    setIsTaxApplied,
    taxPercentage,
    setTaxPercentage,
    items,
    totals,
    handleAddItem,
    handleRemoveItem,
    handleItemChange,
  } = form;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Left Column */}
      <div className="lg:col-span-8 space-y-5">
        {/* Card 1: Quotation Information */}
        <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
            <div className="w-8 h-8 rounded-lg bg-[#F95F07]/10 border border-[#F95F07]/15 flex items-center justify-center shrink-0">
              <svg className="w-4 h-4 text-[#F95F07]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-[#050403] tracking-wide capitalize">Quotation Information</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="space-y-2">
              <label htmlFor="quotationHeading" className="block text-xs font-medium text-[#050403]/80 tracking-wide capitalize ml-0.5 mb-3">
                Quotation Heading
              </label>
              <InputField id="quotationHeading" placeholder="Enter Quotation Heading" value={quotationHeading} onChange={(e) => setQuotationHeading(e.target.value)} focusColor="orange" />
            </div>
            <div className="space-y-2">
              <label htmlFor="quotationNumber" className="block text-xs font-medium text-[#050403]/80 tracking-wide capitalize ml-0.5 mb-3">
                Quotation Number
              </label>
              <InputField id="quotationNumber" placeholder="Enter Quotation Number" value={quotationNumber} onChange={(e) => setQuotationNumber(e.target.value)} focusColor="orange" />
            </div>
            <div className="space-y-2">
              <label htmlFor="quotationCurrency" className="block text-xs font-medium text-[#050403]/80 tracking-wide capitalize ml-0.5 mb-3">
                Currency
              </label>
              <SelectField
                id="quotationCurrency"
                value={currency}
                focusColor="orange"
                onChange={(e) => setCurrency(e.target.value as "AED" | "PKR")}
                options={[
                  { value: "AED", label: "AED" },
                  { value: "PKR", label: "PKR" },
                ]}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="quotationIssueDate" className="block text-xs font-medium text-[#050403]/80 tracking-wide capitalize ml-0.5 mb-3">
                Date Of Issue
              </label>
              <InputField id="quotationIssueDate" type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} focusColor="orange" />
            </div>
            <div className="space-y-2">
              <label htmlFor="quotationValidTill" className="block text-xs font-medium text-[#050403]/80 tracking-wide capitalize ml-0.5 mb-3">
                Valid Till
              </label>
              <InputField id="quotationValidTill" type="date" value={validTill} onChange={(e) => setValidTill(e.target.value)} focusColor="orange" />
            </div>
          </div>
        </div>

        {/* Card 2: Client Details */}
        <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6 relative">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
            <div className="w-8 h-8 rounded-lg bg-[#F95F07]/10 border border-[#F95F07]/15 flex items-center justify-center shrink-0">
              <svg className="w-4 h-4 text-[#F95F07]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-[#050403] tracking-wide capitalize">Client Details</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2 relative">
              <label htmlFor="clientName" className="block text-xs font-medium text-[#050403]/80 tracking-wide capitalize ml-0.5 mb-3">
                Client Name
              </label>
              <InputField id="clientName" placeholder="Enter Client Name" value={clientName} onChange={(e) => onClientNameChange(e.target.value)} focusColor="orange" />
              {clientName && filteredSuggestions.length > 0 && (
                <ul className="absolute top-full left-0 right-0 bg-white border border-slate-100 rounded-xl shadow-lg z-20 max-h-56 overflow-y-auto mt-1 divide-y divide-gray-50">
                  <li className="flex justify-between p-2.5 bg-gray-50/50 text-[10px] font-bold text-gray-500 uppercase tracking-widest rounded-t-xl">
                    Suggestions
                    <IoClose className="text-gray-500 cursor-pointer hover:text-red-500 transition w-3.5 h-3.5" onClick={onClearSuggestions} />
                  </li>
                  {filteredSuggestions.map((c) => (
                    <li key={c._id} className="px-4 py-2.5 hover:bg-[#F95F07]/8 cursor-pointer text-xs text-[#050403] transition border-b border-gray-50/50 last:border-0" onClick={() => onSelectSuggestion(c)}>
                      {c.clientName}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="space-y-2">
              <label htmlFor="clientContact" className="block text-xs font-medium text-[#050403]/80 tracking-wide capitalize ml-0.5 mb-3">
                Client Contact
              </label>
              <InputField id="clientContact" type="tel" placeholder="Enter Contact Number" value={clientContact} onChange={(e) => setClientContact(e.target.value)} focusColor="orange" />
            </div>
            <div className="space-y-2">
              <label htmlFor="clientEmail" className="block text-xs font-medium text-[#050403]/80 tracking-wide capitalize ml-0.5 mb-3">
                Client Email
              </label>
              <InputField id="clientEmail" type="email" placeholder="Enter Client Email" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} focusColor="orange" />
            </div>
            <div className="space-y-2">
              <label htmlFor="clientCompany" className="block text-xs font-medium text-[#050403]/80 tracking-wide capitalize ml-0.5 mb-3">
                Company Name
              </label>
              <InputField id="clientCompany" placeholder="Enter Company Name" value={clientCompany} onChange={(e) => setClientCompany(e.target.value)} focusColor="orange" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label htmlFor="clientAddress" className="block text-xs font-medium text-[#050403]/80 tracking-wide capitalize ml-0.5 mb-3">
                Client Address
              </label>
              <TextAreaField id="clientAddress" placeholder="Enter Address Here..." value={clientAddress} onChange={(e) => setClientAddress(e.target.value)} rows={3} focusColor="orange" />
            </div>
          </div>
        </div>

        {/* Card 3: Item Details */}
        <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
            <div className="w-8 h-8 rounded-lg bg-[#F95F07]/10 border border-[#F95F07]/15 flex items-center justify-center shrink-0">
              <svg className="w-4 h-4 text-[#F95F07]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-[#050403] tracking-wide capitalize">Item Details</h3>
          </div>

          <div className="hidden md:block w-full border border-slate-100 rounded-xl overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-100 table-auto">
                <thead className="bg-slate-50/70">
                  <tr className="text-[#050403] text-xs font-semibold capitalize tracking-wide text-left border-b border-slate-100">
                    <th className="pt-4 pb-3 px-2">#</th>
                    <th className="pt-4 pb-3 px-2 w-[42%]">Item / Description</th>
                    <th className="pt-4 pb-3 px-2">Rate ({currency})</th>
                    <th className="pt-4 pb-3 px-2">Qty</th>
                    <th className="pt-4 pb-3 px-2">Amount</th>
                    <th className="pt-4 pb-3 px-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {items.map((item: QuotationFormItem, index: number) => (
                    <tr key={item.productId} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-2 py-3 text-xs text-gray-500 font-semibold align-top pt-4">{index + 1}</td>
                      <td className="px-2 py-3 space-y-1.5">
                        <InputField id={`quotation-product-${item.productId}`} placeholder="Item Name (e.g. Solar Panel 645 Watts)" className="w-full font-medium" value={item.productName} onChange={(e) => handleItemChange(item.productId, "productName", e.target.value)} focusColor="orange" />
                        <InputField id={`quotation-desc-${item.productId}`} placeholder="Description / specifications (optional)" className="w-full text-xs text-gray-600 bg-gray-50/60" value={item.productDescription || ""} onChange={(e) => handleItemChange(item.productId, "productDescription", e.target.value)} focusColor="orange" />
                      </td>
                      <td className="px-2 py-3 align-top pt-2">
                        <InputField id={`quotation-rate-${item.productId}`} type="number" placeholder="Rate" className="w-full" value={item.productRate} onChange={(e) => handleItemChange(item.productId, "productRate", e.target.value)} focusColor="orange" />
                      </td>
                      <td className="px-2 py-3 align-top pt-2">
                        <InputField id={`quotation-qty-${item.productId}`} type="number" placeholder="Qty" className="w-full" value={item.productQty} onChange={(e) => handleItemChange(item.productId, "productQty", e.target.value)} focusColor="orange" />
                      </td>
                      <td className="px-2 py-3 align-top pt-2">
                        <InputField id={`quotation-amount-${item.productId}`} type="number" placeholder="Amount" className="w-full bg-gray-50 border-gray-200" value={item.productAmount} readOnly focusColor="orange" />
                      </td>
                      <td className="px-2 py-3 text-right align-top pt-4">
                        <button type="button" className="text-red-500 hover:text-red-700 transition duration-150 cursor-pointer inline-flex items-center justify-center" onClick={() => handleRemoveItem(item.productId)} title="Remove Item">
                          <TrashIcon size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="md:hidden space-y-3">
            {items.map((item: QuotationFormItem, index: number) => (
              <div key={item.productId} className="border border-slate-100 p-4 space-y-3 bg-white rounded-xl shadow-sm">
                <div className="flex justify-between items-center bg-slate-50/70 px-3 py-2 border-b border-slate-100 rounded-t-xl -mx-4 -mt-4">
                  <span className="text-[10px] font-bold text-[#050403]/70 uppercase tracking-widest">#{index + 1}</span>
                  <button type="button" className="text-red-500 hover:text-red-700 transition inline-flex items-center justify-center" onClick={() => handleRemoveItem(item.productId)} title="Remove Item">
                    <TrashIcon size={18} />
                  </button>
                </div>
                <InputField id={`quotation-product-${item.productId}`} placeholder="Item Name" className="w-full font-medium" value={item.productName} onChange={(e) => handleItemChange(item.productId, "productName", e.target.value)} focusColor="orange" />
                <InputField id={`quotation-desc-${item.productId}`} placeholder="Description / specifications (optional)" className="w-full text-xs text-gray-600 bg-gray-50/60" value={item.productDescription || ""} onChange={(e) => handleItemChange(item.productId, "productDescription", e.target.value)} focusColor="orange" />
                <div className="grid grid-cols-2 gap-2.5">
                  <InputField id={`quotation-rate-${item.productId}`} type="number" placeholder="Rate" className="w-full" value={item.productRate} onChange={(e) => handleItemChange(item.productId, "productRate", e.target.value)} focusColor="orange" />
                  <InputField id={`quotation-qty-${item.productId}`} type="number" placeholder="Qty" className="w-full" value={item.productQty} onChange={(e) => handleItemChange(item.productId, "productQty", e.target.value)} focusColor="orange" />
                </div>
                <InputField id={`quotation-amount-${item.productId}`} type="number" placeholder="Amount" className="w-full bg-gray-50 border-gray-200" value={item.productAmount} readOnly focusColor="orange" />
              </div>
            ))}
          </div>

          <div className="flex justify-start">
            <button type="button" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border border-[#F95F07] text-[#F95F07] px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize tracking-wider hover:bg-[#F95F07]/8 transition-all duration-200 cursor-pointer" onClick={handleAddItem}>
              <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Add Row
            </button>
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div className="lg:col-span-4 space-y-5">
        {/* Summary Card */}
        <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between text-sm font-normal text-[#050403] tracking-wide">
            <span>Sub Total:</span>
            <span className="font-medium text-[#050403]">{totals.subTotal} {currency}</span>
          </div>

          {/* Apply VAT */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-medium text-[#050403] tracking-wide">
                <input
                  type="checkbox"
                  checked={isVatApplied}
                  onChange={(e) => setIsVatApplied(e.target.checked)}
                  className="rounded border-gray-300 accent-[#F95F07] h-3.5 w-3.5 cursor-pointer"
                />
                <span>Apply VAT</span>
              </label>
              {isVatApplied && (
                <div className="flex items-center gap-1.5">
                  <div className="relative flex items-center">
                    <input
                      type="number"
                      placeholder="0"
                      value={vatPercentage}
                      onChange={(e) => setVatPercentage(e.target.value)}
                      className="w-20 pl-2.5 pr-6 py-1 rounded bg-white border border-gray-200 text-[#050403] text-right text-xs font-normal tracking-wide transition-all duration-150 focus:border-[#F95F07] focus:outline-none"
                    />
                    <span className="absolute right-2 text-gray-400 text-xs font-normal select-none pointer-events-none">%</span>
                  </div>
                  <div className="px-3 py-1 rounded bg-white border border-gray-200 text-[#050403] text-right text-xs font-normal tracking-wide w-28 select-none">
                    {totals.vatAmount || 0}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Apply Tax */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-medium text-[#050403] tracking-wide">
                <input
                  type="checkbox"
                  checked={isTaxApplied}
                  onChange={(e) => setIsTaxApplied(e.target.checked)}
                  className="rounded border-gray-300 accent-[#F95F07] h-3.5 w-3.5 cursor-pointer"
                />
                <span>Apply Tax</span>
              </label>
              {isTaxApplied && (
                <div className="flex items-center gap-1.5">
                  <div className="relative flex items-center">
                    <input
                      type="number"
                      placeholder="0"
                      value={taxPercentage}
                      onChange={(e) => setTaxPercentage(e.target.value)}
                      className="w-20 pl-2.5 pr-6 py-1 rounded bg-white border border-gray-200 text-[#050403] text-right text-xs font-normal tracking-wide transition-all duration-150 focus:border-[#F95F07] focus:outline-none"
                    />
                    <span className="absolute right-2 text-gray-400 text-xs font-normal select-none pointer-events-none">%</span>
                  </div>
                  <div className="px-3 py-1 rounded bg-white border border-gray-200 text-[#050403] text-right text-xs font-normal tracking-wide w-28 select-none">
                    {totals.taxAmount}
                  </div>
                </div>
              )}
            </div>
          </div>

          <hr className="border-slate-100 my-4" />

          <div className="flex items-center justify-between text-base font-bold text-[#050403] tracking-wide">
            <span>Grand Total:</span>
            <span className="text-[#F95F07] text-lg font-extrabold">{totals.grandTotal} {currency}</span>
          </div>

          <div className="bg-[#F95F07]/5 border border-[#F95F07]/15 rounded-xl p-3.5 space-y-1">
            <div className="text-[11px] font-semibold text-[#F95F07] capitalize tracking-wide">Amount in words:</div>
            <div className="text-[11px] font-normal text-[#050403] capitalize tracking-wide leading-relaxed mt-1">{totals.grandTotal > 0 ? numberToWords(totals.grandTotal, currency) : `${currency} Zero only`}</div>
          </div>
        </div>

        {/* Terms & Conditions Card */}
        <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-5">
          <div className="pb-4 border-b border-slate-100">
            <h3 className="text-base font-bold text-[#050403] tracking-wide capitalize">Terms &amp; Conditions</h3>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-medium text-[#050403]/80 tracking-wide capitalize ml-0.5">Select Term</label>
            <TermSelector
              terms={terms}
              placeholder="Select Term (Optional)"
              variant="select"
              onSelect={(content) => {
                const isEffectivelyEmpty = !quotationConditions || quotationConditions.replace(/<[^>]*>?/gm, "").trim() === "";
                if (isEffectivelyEmpty) {
                  setQuotationConditions(content);
                } else {
                  setQuotationConditions(quotationConditions + content);
                }
              }}
            />
          </div>
          <div className="space-y-2 pt-3.5">
            <label className="block text-xs font-medium text-[#050403]/80 tracking-wide capitalize ml-0.5">Terms &amp; Conditions</label>
            <RichTextEditor value={quotationConditions} onChange={(val) => setQuotationConditions(val)} placeholder="Enter terms and conditions" />
          </div>
        </div>
      </div>
    </div>
  );
}
