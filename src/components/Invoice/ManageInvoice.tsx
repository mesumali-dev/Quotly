"use client";

import { useRouter } from "next/navigation";
import { FaReceipt } from "react-icons/fa";
import { DeleteDialog, ConfirmDialog, TableSkeleton, SuccessDialog, ErrorDialog, Toast, InputField, SelectField, RefreshIcon, PencilIcon, TrashIcon, DownloadIcon, ChevronLeftIcon, ChevronRightIcon, SearchIcon } from "@/components/common/ui";
import InvoicePDF from "./Pdf/InvoicePDF";
import PDFDownloadButton from "../Quotation/Pdf/PDFDownloadButton";
import { useInvoiceContext } from "./InvoiceContext";
import { useInvoicesList } from "./logic";
import type { InvoiceTypes } from "@/types/invoiceTypes";
import type { CompanySettings } from "@/types/settingsTypes";

type SlipRecord = Record<string, unknown>;

interface ManageInvoiceProps {
  initialInvoices: InvoiceTypes[];
  companySettings?: CompanySettings;
  slips: SlipRecord[];
}

export default function ManageInvoice({ initialInvoices, companySettings, slips }: ManageInvoiceProps) {
  const router = useRouter();
  const { setIsEditing, setEditableInvoice } = useInvoiceContext();
  const {
    searchQuery,
    setSearchQuery,
    isDebouncing,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    currentPage,
    setCurrentPage,
    totalEntries,
    totalPages,
    startIndex,
    endIndex,
    paginatedInvoices,
    actionLoading,
    actionError,
    actionSuccess,
    actionSuccessTitle,
    setActionError,
    setActionSuccess,
    showDeleteDialog,
    selectedDeleteId,
    deleteRequest,
    cancelDelete,
    confirmDelete,
    showConvertDialog,
    convertTarget,
    convertRequest,
    cancelConvert,
    confirmConvert,
    receivedAmount,
    setReceivedAmount,
    paymentMode,
    setPaymentMode,
    convertPaymentDate,
    setConvertPaymentDate,
    getOutstanding,
    showToast,
    toastMessage,
    setShowToast,
    refresh,
  } = useInvoicesList({ initial: initialInvoices, slips });

  const selectedInvoice = paginatedInvoices.find((item) => item._id === selectedDeleteId);

  const handleEdit = (item: InvoiceTypes) => {
    setEditableInvoice(item);
    setIsEditing(true);
  };

  return (
    <div className="relative space-y-6">
      {/* Filter Box */}
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] px-4 sm:px-6 py-4 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-[#050403] text-center lg:text-left">Invoices Overview</h3>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
          {/* Search Input */}
          <div className="relative w-full sm:w-60">
            <SearchIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search invoice # (e.g. 0020)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg pl-8 pr-8 py-2 text-xs font-medium outline-none focus:border-[#F95F07] focus:ring-1 focus:ring-[#F95F07]/20 text-[#050403] transition-all placeholder:text-gray-400"
            />
            {isDebouncing && (
              <span className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1 text-[10px] text-[#F95F07] font-semibold bg-[#F95F07]/10 px-1.5 py-0.5 rounded animate-pulse" title="Searching after 1s of typing stop...">
                1s...
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 w-full sm:flex sm:flex-row sm:items-center sm:w-auto">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
              <span className="text-[11px] sm:text-xs font-semibold text-[#050403] tracking-wide">From:</span>
              <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className="w-full sm:w-32.5 bg-white border border-gray-200 rounded-lg px-2 sm:px-3 py-2 text-xs font-medium outline-none focus:border-[#F95F07] focus:ring-1 focus:ring-[#F95F07]/20 text-[#050403] transition-all [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-40 hover:[&::-webkit-calendar-picker-indicator]:opacity-75 [&::-webkit-calendar-picker-indicator]:scale-110" />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
              <span className="text-[11px] sm:text-xs font-semibold text-[#050403] tracking-wide">To:</span>
              <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className="w-full sm:w-32.5 bg-white border border-gray-200 rounded-lg px-2 sm:px-3 py-2 text-xs font-medium outline-none focus:border-[#F95F07] focus:ring-1 focus:ring-[#F95F07]/20 text-[#050403] transition-all [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-40 hover:[&::-webkit-calendar-picker-indicator]:opacity-75 [&::-webkit-calendar-picker-indicator]:scale-110" />
            </div>
          </div>
          <button onClick={refresh} className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-[#F95F07]/10 hover:bg-[#F95F07]/15 text-[#F95F07] border-none px-4 py-2 rounded-lg text-xs font-bold transition-all duration-150 cursor-pointer">
            <RefreshIcon size={13} className="shrink-0 text-[#F95F07]" />
            Refresh
          </button>
        </div>
      </div>

      {/* Table Box */}
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] overflow-hidden pt-4">
        {actionLoading ? (
          <TableSkeleton columns={8} showActionPill hasBadgeColumn />
        ) : (
          <>
            {/* Desktop View */}
            <div className="hidden md:block w-full overflow-x-auto">
              <table className="min-w-200 w-full bg-white">
                <thead>
                  <tr className="bg-slate-50/70 text-[#050403] text-xs font-semibold tracking-wide capitalize border-t border-b border-slate-100">
                    <th className="pt-4 pb-3 px-4 text-left">#</th>
                    <th className="pt-4 pb-3 px-4 text-left">Invoice ID</th>
                    <th className="pt-4 pb-3 px-4 text-left">Client</th>
                    <th className="pt-4 pb-3 px-4 text-left">Date</th>
                    <th className="pt-4 pb-3 px-4 text-left">Amount</th>
                    <th className="pt-4 pb-3 px-4 text-left">From</th>
                    <th className="pt-4 pb-3 pl-9 text-left">Actions</th>
                    <th className="pt-4 pb-3 px-4 text-left">To Slip</th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedInvoices.map((item, index) => (
                    <tr key={item._id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-all duration-150 text-[12.5px] font-medium text-[#050403]">
                      <td className="py-2.25 px-4">{startIndex + index + 1}</td>
                      <td className="py-2.25 px-4 text-[#050403] font-semibold">{item.invoiceNumber}</td>
                      <td className="py-2.25 px-4">{item.client?.name}</td>
                      <td className="py-2.25 px-4">{item.issueDate ? new Date(item.issueDate).toLocaleDateString("en-US") : "N/A"}</td>
                      <td className="py-2.25 px-4">{item.totals?.grandTotal} {item.currency || "PKR"}</td>
                      <td className="py-2.25 px-4">
                        <span className="px-2 py-0.5 rounded bg-gray-100 text-[10px] font-bold uppercase tracking-tight text-gray-500">{item.relatedQuotation ? `From ${item.relatedQuotation}` : "Manual"}</span>
                      </td>
                      <td className="py-2.25 px-4">
                        <div className="flex items-center space-x-6">
                          <button onClick={() => handleEdit(item)} title="Edit" className="text-blue-500 hover:text-blue-600 transition-colors duration-150 cursor-pointer">
                            <PencilIcon size={14} />
                          </button>
                          <button onClick={() => deleteRequest(item._id)} title="Delete" className="text-red-500 hover:text-red-600 transition-colors duration-150 cursor-pointer">
                            <TrashIcon size={14} />
                          </button>
                          <PDFDownloadButton document={<InvoicePDF data={item} company={companySettings} slips={slips} />} fileName={item.invoiceNumber} className="text-green-500 hover:text-green-600 transition-colors duration-150 cursor-pointer" title="Download">
                            <DownloadIcon size={14} />
                          </PDFDownloadButton>
                        </div>
                      </td>
                      <td className="py-2.25 px-4">
                        <button onClick={() => convertRequest(item)} className="bg-white text-[#F95F07] border border-[#F95F07]/35 px-3 py-1.5 rounded-lg text-[10.5px] font-semibold capitalize tracking-wide hover:bg-[#F95F07] hover:text-white transition-all duration-200 cursor-pointer">
                          Convert
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile View */}
            <div className="space-y-4 md:hidden p-4">
              {paginatedInvoices.map((item) => (
                <div key={item._id} className="bg-white border border-slate-100 rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-bold text-[#F95F07] uppercase tracking-wider bg-[#F95F07]/10 px-2 py-0.5 rounded">Invoice</span>
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider bg-gray-100 px-2 py-0.5 rounded">{item.relatedQuotation ? `From ${item.relatedQuotation}` : "Manual"}</span>
                      </div>
                      <h3 className="text-sm font-bold text-[#050403] tracking-tight mt-1">{item.invoiceNumber}</h3>
                      <p className="text-[10px] text-gray-400 font-semibold">{item.issueDate ? new Date(item.issueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "N/A"}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-gray-400 font-medium block uppercase tracking-wider">Amount</span>
                      <span className="text-sm font-bold text-[#050403] block mt-0.5">{item.totals?.grandTotal} {item.currency || "PKR"}</span>
                    </div>
                  </div>

                  <div className="bg-gray-50/50 rounded-lg p-3 flex items-center gap-3 border border-gray-100/50">
                    <div className="w-8 h-8 rounded-full bg-[#050403]/5 flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Client</span>
                      <p className="text-xs font-bold text-gray-700 leading-tight">{item.client?.name}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-3.5 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(item)} title="Edit" className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-200 flex items-center justify-center cursor-pointer">
                        <PencilIcon size={13} />
                      </button>
                      <button onClick={() => deleteRequest(item._id)} title="Delete" className="w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200 flex items-center justify-center cursor-pointer">
                        <TrashIcon size={13} />
                      </button>
                      <PDFDownloadButton document={<InvoicePDF data={item} company={companySettings} slips={slips} />} fileName={item.invoiceNumber} className="w-8 h-8 rounded-lg bg-green-50 text-green-500 hover:bg-green-500 hover:text-white transition-all duration-200 flex items-center justify-center cursor-pointer" title="Download">
                        <DownloadIcon size={13} />
                      </PDFDownloadButton>
                    </div>
                    <button onClick={() => convertRequest(item)} className="bg-[#F95F07] text-white border border-[#F95F07] px-4 py-2 rounded-lg text-xs font-semibold capitalize tracking-wide hover:bg-[#e05506] transition-all duration-200 cursor-pointer shadow-sm shadow-[#F95F07]/15">
                      Convert
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Footer */}
            {totalEntries > 0 && (
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-4 sm:px-6 py-4 border-t border-slate-100 bg-white">
                <div className="text-xs text-gray-500 font-medium">
                  Showing {totalEntries === 0 ? 0 : startIndex + 1} to {endIndex} of {totalEntries} entries
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))} disabled={currentPage === 1} className="w-8 h-8 flex items-center justify-center rounded-lg text-xs font-semibold bg-white text-gray-500 hover:bg-gray-50 border border-gray-200 disabled:opacity-40 disabled:hover:bg-white cursor-pointer disabled:cursor-not-allowed transition-colors">
                    <ChevronLeftIcon size={14} />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button key={page} onClick={() => setCurrentPage(page)} className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${currentPage === page ? "bg-[#F95F07] text-white border-[#F95F07]" : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"}`}>
                      {page}
                    </button>
                  ))}
                  <button onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))} disabled={currentPage === totalPages} className="w-8 h-8 flex items-center justify-center rounded-lg text-xs font-semibold bg-white text-gray-500 hover:bg-gray-50 border border-gray-200 disabled:opacity-40 disabled:hover:bg-white cursor-pointer disabled:cursor-not-allowed transition-colors">
                    <ChevronRightIcon size={14} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {showDeleteDialog && (
          <DeleteDialog
            onCancel={cancelDelete}
            onConfirm={confirmDelete}
            title="Delete Invoice"
            message="Are you sure you want to delete"
            highlightText={selectedInvoice ? `${selectedInvoice.invoiceNumber}?` : "this Invoice?"}
            subMessage="This action cannot be undone."
          />
        )}
        {showConvertDialog && convertTarget && (() => {
          const outstanding = getOutstanding(convertTarget);
          return (
            <ConfirmDialog
              onCancel={cancelConvert}
              onConfirm={confirmConvert}
              title="Convert To Slip"
              confirmText="Convert"
              cancelText="Cancel"
              confirmButtonClassName="bg-[#F95F07] hover:bg-[#e05506]"
              icon={<FaReceipt className="text-[#F95F07] w-6 h-6 animate-pulse-subtle" />}
            >
              <div className="w-full text-left space-y-4 my-2 px-1">
                <div className="space-y-3 text-sm font-normal text-gray-800 py-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted tracking-wide text-xs">Invoice</span>
                    <span className="text-[#F95F07] font-semibold select-all tracking-wide text-xs">{convertTarget.invoiceNumber}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted tracking-wide text-xs">Pending Amount</span>
                    <span className="text-[#F95F07] font-semibold tracking-wide text-xs">{outstanding.toLocaleString()} {convertTarget.currency || "PKR"}</span>
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-gray-100">
                  <InputField id="convertPaymentDate" label="Date" type="date" value={convertPaymentDate} onChange={(e) => setConvertPaymentDate(e.target.value)} focusColor="orange" />

                  <SelectField
                    id="paymentMode"
                    label="Payment Option"
                    options={[
                      { value: "Cash", label: "Cash" },
                      { value: "Bank", label: "Bank Transfer" },
                      { value: "Cheque", label: "Cheque" },
                      { value: "Online", label: "Online Transfer" },
                    ]}
                    value={paymentMode}
                    onChange={(e) => setPaymentMode(e.target.value)}
                    focusColor="orange"
                  />

                  <InputField id="receivedAmount" label="Enter Received Amount" type="number" placeholder="Enter received amount" value={receivedAmount} onChange={(e) => setReceivedAmount(e.target.value)} min={0} max={outstanding} focusColor="orange" />
                </div>
              </div>
            </ConfirmDialog>
          );
        })()}
        {actionSuccess && (
          <SuccessDialog
            title={actionSuccessTitle}
            message={actionSuccess}
            confirmText="View Slip"
            cancelText="Close"
            onClose={() => setActionSuccess(null)}
            onView={() => {
              setActionSuccess(null);
              router.push("/ManageSlips");
            }}
          />
        )}
        {actionError && <ErrorDialog title="Action Failed" message={actionError} onClose={() => setActionError(null)} />}
        <Toast show={showToast} title="Invoice Deleted" message={toastMessage} onClose={() => setShowToast(false)} />
      </div>
    </div>
  );
}
