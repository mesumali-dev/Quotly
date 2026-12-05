"use client";

import { IoClose } from "react-icons/io5";
import { InputField, SelectField, TextAreaField, TrashIcon } from "@/components/common/ui";
import RichTextEditor from "@/components/common/RichTextEditor";
import TermSelector from "@/components/common/TermSelector";
import { numberToWords } from "@/utils";
import type { UsePurchaseOrderFormReturn } from "./logic";
import type { VendorSuggestion } from "@/lib/purchaseOrder/purchase-order-service";
import type { Term } from "@/sanity/queries/terms";

interface PurchaseOrderFormFieldsProps {
  form: UsePurchaseOrderFormReturn;
  filteredSuggestions: VendorSuggestion[];
  onVendorNameChange: (value: string) => void;
  onSelectSuggestion: (vendor: VendorSuggestion) => void;
  onClearSuggestions: () => void;
  terms?: Term[];
}

export default function PurchaseOrderFormFields({
  form,
  filteredSuggestions,
  onVendorNameChange,
  onSelectSuggestion,
  onClearSuggestions,
  terms,
}: PurchaseOrderFormFieldsProps) {
  const {
    poHeading,
    setPoHeading,
    poNumber,
    setPoNumber,
    currency,
    setCurrency,
    status,
    setStatus,
    issueDate,
    setIssueDate,
    deliveryDate,
    setDeliveryDate,
    vendorName,
    vendorContact,
    setVendorContact,
    vendorEmail,
    setVendorEmail,
    vendorCompany,
    setVendorCompany,
    vendorTrn,
    setVendorTrn,
    vendorAddress,
    setVendorAddress,
    poConditions,
    setPoConditions,
    isVatApplied,
    setIsVatApplied,
    vatPercentage,
    setVatPercentage,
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
        {/* Card 1: PO Information */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-5 space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100">
            <svg className="w-5 h-5 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-base font-bold text-dark tracking-wide capitalize">Purchase Order Information</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="space-y-2">
              <label htmlFor="poHeading" className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5 mb-3">
                PO Heading
              </label>
              <InputField id="poHeading" placeholder="PO Heading" value={poHeading} onChange={(e) => setPoHeading(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label htmlFor="poNumber" className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5 mb-3">
                PO Number
              </label>
              <InputField id="poNumber" placeholder="PO Number" value={poNumber} onChange={(e) => setPoNumber(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label htmlFor="poCurrency" className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5 mb-3">
                Currency
              </label>
              <SelectField
                id="poCurrency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as "AED" | "PKR")}
                options={[
                  { value: "AED", label: "AED" },
                  { value: "PKR", label: "PKR" },
                ]}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="poStatus" className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5 mb-3">
                Status
              </label>
              <SelectField
                id="poStatus"
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                options={[
                  { value: "Pending", label: "Pending" },
                  { value: "Approved", label: "Approved" },
                  { value: "Received", label: "Received" },
                  { value: "Cancelled", label: "Cancelled" },
                ]}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="poIssueDate" className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5 mb-3">
                Date Of Issue
              </label>
              <InputField id="poIssueDate" type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label htmlFor="poDeliveryDate" className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5 mb-3">
                Expected Delivery
              </label>
              <InputField id="poDeliveryDate" type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} />
            </div>
          </div>
        </div>

        {/* Card 2: Vendor Details */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-5 space-y-6 relative">
          <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100">
            <svg className="w-5 h-5 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <h3 className="text-base font-bold text-dark tracking-wide capitalize">Vendor / Supplier Details</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2 relative">
              <label htmlFor="vendorName" className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5 mb-3">
                Vendor Name
              </label>
              <InputField id="vendorName" placeholder="Enter Vendor Name..." value={vendorName} onChange={(e) => onVendorNameChange(e.target.value)} />
              {vendorName && filteredSuggestions.length > 0 && (
                <ul className="absolute top-full left-0 right-0 bg-white border border-gray-100 rounded-lg shadow-lg z-20 max-h-56 overflow-y-auto mt-1 divide-y divide-gray-50">
                  <li className="flex justify-between p-2.5 bg-gray-50/50 text-[10px] font-bold text-gray-500 uppercase tracking-widest rounded-t-lg">
                    Known Vendors
                    <IoClose className="text-gray-500 cursor-pointer hover:text-red-500 transition w-3.5 h-3.5" onClick={onClearSuggestions} />
                  </li>
                  {filteredSuggestions.map((v, i) => (
                    <li key={i} className="px-4 py-2.5 hover:bg-primary/5 cursor-pointer text-xs text-dark transition border-b border-gray-50/50 last:border-0" onClick={() => onSelectSuggestion(v)}>
                      <p className="font-semibold">{v.name}</p>
                      {v.company && <p className="text-[10px] text-gray-400">{v.company}</p>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="space-y-2">
              <label htmlFor="vendorContact" className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5 mb-3">
                Phone Number
              </label>
              <InputField id="vendorContact" type="tel" placeholder="Enter Phone Number..." value={vendorContact} onChange={(e) => setVendorContact(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label htmlFor="vendorEmail" className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5 mb-3">
                Email Address
              </label>
              <InputField id="vendorEmail" type="email" placeholder="Enter Email Address..." value={vendorEmail} onChange={(e) => setVendorEmail(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label htmlFor="vendorCompany" className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5 mb-3">
                Company Name
              </label>
              <InputField id="vendorCompany" placeholder="Enter Vendor Company..." value={vendorCompany} onChange={(e) => setVendorCompany(e.target.value)} />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label htmlFor="vendorTrn" className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5 mb-3">
                Tax / TRN Number
              </label>
              <InputField id="vendorTrn" placeholder="Enter Vendor TRN (optional)..." value={vendorTrn} onChange={(e) => setVendorTrn(e.target.value)} />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label htmlFor="vendorAddress" className="block text-xs font-medium text-dark tracking-wide capitalize ml-0.5 mb-3">
                Vendor Address
              </label>
              <TextAreaField id="vendorAddress" placeholder="Enter Vendor Address Here..." value={vendorAddress} onChange={(e) => setVendorAddress(e.target.value)} rows={3} />
            </div>
          </div>
        </div>

        {/* Card 3: Item Details */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-5 space-y-6">
          <div className="flex items-center gap-2.5">
            <svg className="w-5 h-5 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
            </svg>
            <h3 className="text-base font-bold text-dark tracking-wide capitalize">Items / Ordered Goods</h3>
          </div>

          <div className="hidden md:block w-full border border-gray-100 rounded-lg overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-100 table-auto">
                <thead className="bg-gray-50/50">
                  <tr className="text-dark text-xs font-semibold capitalize tracking-wide text-left border-b border-gray-100">
                    <th className="pt-4 pb-3 px-2">#</th>
                    <th className="pt-4 pb-3 px-2 w-[42%]">Item / Description</th>
                    <th className="pt-4 pb-3 px-2">Rate ({currency})</th>
                    <th className="pt-4 pb-3 px-2">Qty</th>
                    <th className="pt-4 pb-3 px-2">Amount</th>
                    <th className="pt-4 pb-3 px-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {items.map((item, index) => (
                    <tr key={item.productId} className="hover:bg-gray-50/50 transition duration-150">
                      <td className="py-2.5 px-2 text-xs font-semibold text-gray-400">{index + 1}</td>
                      <td className="py-2.5 px-2">
                        <div className="space-y-1.5">
                          <InputField
                            id={`itemName-${item.productId}`}
                            placeholder="Item Name (Required)"
                            value={item.productName}
                            onChange={(e) => handleItemChange(item.productId, "productName", e.target.value)}
                          />
                          <InputField
                            id={`itemDescription-${item.productId}`}
                            placeholder="Description / Specifications (Optional)"
                            value={item.productDescription}
                            onChange={(e) => handleItemChange(item.productId, "productDescription", e.target.value)}
                          />
                        </div>
                      </td>
                      <td className="py-2.5 px-2">
                        <InputField
                          id={`itemRate-${item.productId}`}
                          type="number"
                          placeholder="0.00"
                          value={item.productRate}
                          onChange={(e) => handleItemChange(item.productId, "productRate", e.target.value)}
                        />
                      </td>
                      <td className="py-2.5 px-2">
                        <InputField
                          id={`itemQty-${item.productId}`}
                          type="number"
                          placeholder="1"
                          value={item.productQty}
                          onChange={(e) => handleItemChange(item.productId, "productQty", e.target.value)}
                        />
                      </td>
                      <td className="py-2.5 px-2">
                        <InputField id={`itemAmount-${item.productId}`} readOnly value={item.productAmount} />
                      </td>
                      <td className="py-2.5 px-2 text-right">
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item.productId)}
                          className="text-gray-300 hover:text-red-500 p-1 rounded transition duration-150 cursor-pointer"
                          title="Remove item"
                        >
                          <TrashIcon size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="md:hidden space-y-4">
            {items.map((item, index) => (
              <div key={item.productId} className="bg-gray-50/50 border border-gray-100 rounded-lg p-3 space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                  <span className="text-xs font-bold text-gray-400">Item #{index + 1}</span>
                  <button type="button" onClick={() => handleRemoveItem(item.productId)} className="text-red-500 hover:text-red-700">
                    <TrashIcon size={16} />
                  </button>
                </div>
                <div className="space-y-2">
                  <InputField
                    id={`mobile-itemName-${item.productId}`}
                    label="Item Name"
                    placeholder="Item Name"
                    value={item.productName}
                    onChange={(e) => handleItemChange(item.productId, "productName", e.target.value)}
                  />
                  <InputField
                    id={`mobile-itemDescription-${item.productId}`}
                    label="Description"
                    placeholder="Description (Optional)"
                    value={item.productDescription}
                    onChange={(e) => handleItemChange(item.productId, "productDescription", e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <InputField
                    id={`mobile-itemRate-${item.productId}`}
                    label="Rate"
                    type="number"
                    value={item.productRate}
                    onChange={(e) => handleItemChange(item.productId, "productRate", e.target.value)}
                  />
                  <InputField
                    id={`mobile-itemQty-${item.productId}`}
                    label="Quantity"
                    type="number"
                    value={item.productQty}
                    onChange={(e) => handleItemChange(item.productId, "productQty", e.target.value)}
                  />
                </div>
                <InputField id={`mobile-itemAmount-${item.productId}`} label="Total Amount" readOnly value={item.productAmount} />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAddItem}
            className="w-full sm:w-auto px-5 py-2.5 bg-primary/10 text-primary border border-primary/20 rounded hover:bg-primary/20 text-xs font-semibold tracking-wider uppercase transition cursor-pointer flex items-center justify-center gap-2"
          >
            <span>+ Add Item</span>
          </button>
        </div>
      </div>

      {/* Right Column: Conditions, VAT, Summary */}
      <div className="lg:col-span-4 space-y-5">
        {/* Conditions Card */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="text-sm font-bold text-dark">Terms & Conditions</h3>
            {terms && terms.length > 0 && (
              <TermSelector terms={terms} onSelect={(text) => setPoConditions((prev) => (prev ? `${prev}\n${text}` : text))} />
            )}
          </div>
          <RichTextEditor value={poConditions} onChange={setPoConditions} placeholder="Delivery terms, payment milestones, warranties..." />
        </div>

        {/* VAT Card */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-dark">Apply 5% UAE VAT</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={isVatApplied} onChange={(e) => setIsVatApplied(e.target.checked)} className="sr-only peer" />
              <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
          {isVatApplied && (
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-gray-400">VAT (%)</label>
                <InputField id="vatPercentage" type="number" value={vatPercentage} onChange={(e) => setVatPercentage(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-gray-400">VAT Amount ({currency})</label>
                <InputField id="vatAmount" readOnly value={totals.vatAmount ? totals.vatAmount.toFixed(2) : "0.00"} />
              </div>
            </div>
          )}
        </div>

        {/* Summary Card */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-5 space-y-4">
          <h3 className="text-sm font-bold text-dark pb-3 border-b border-gray-100">Order Summary</h3>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal:</span>
              <span className="font-semibold text-dark">{totals.subTotal.toFixed(2)} {currency}</span>
            </div>
            {isVatApplied && (
              <div className="flex justify-between text-gray-500">
                <span>VAT ({vatPercentage}%):</span>
                <span className="font-semibold text-dark">{totals.vatAmount ? totals.vatAmount.toFixed(2) : "0.00"} {currency}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-bold text-dark pt-3 border-t border-gray-100">
              <span>Grand Total:</span>
              <span className="text-primary">{totals.grandTotal.toFixed(2)} {currency}</span>
            </div>
            {totals.grandTotal > 0 && (
              <p className="text-[10.5px] italic text-gray-400 pt-2 border-t border-gray-50 capitalize">
                {numberToWords(totals.grandTotal)} {currency === "AED" ? "Dirhams only" : "Rupees only"}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
