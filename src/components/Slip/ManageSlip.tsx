"use client";

import { DeleteDialog, TableSkeleton, SuccessDialog, ErrorDialog, Toast, RefreshIcon, PencilIcon, TrashIcon, DownloadIcon, ChevronLeftIcon, ChevronRightIcon, SearchIcon } from "@/components/common/ui";
import SlipPDF from "./Pdf/SlipPDF";
import PDFDownloadButton from "../Quotation/Pdf/PDFDownloadButton";
import { useSlipContext } from "./SlipContext";
import { useSlipsList } from "./logic";
import type { SlipType } from "@/types/slipTypes";
import type { CompanySettings } from "@/types/settingsTypes";

function getPaymentOption(item: SlipType): string {
  if (item.paymentOption) return item.paymentOption;
  if (item.pendingAmount === 0) return "Full";
  if (item.pendingAmount === item.totalAmount) return "Unpaid";
  return "Partial";
}

interface ManageSlipProps {
  initialSlips: SlipType[];
  companySettings?: CompanySettings;
}

export default function ManageSlip({ initialSlips, companySettings }: ManageSlipProps) {
  const currency = companySettings?.defaultCurrency || "PKR";
  const { setIsEditing, setEditableSlip } = useSlipContext();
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
    paginatedSlips,
    actionLoading,
    actionError,
    setActionError,
    showDeleteDialog,
    selectedDeleteId,
    deleteRequest,
    cancelDelete,
    confirmDelete,
    showToast,
    toastMessage,
    setShowToast,
    refresh,
  } = useSlipsList({ initial: initialSlips });

  const selectedSlip = paginatedSlips.find((item) => item._id === selectedDeleteId);

  const handleEdit = (item: SlipType) => {
    setEditableSlip(item);
    setIsEditing(true);
  };

  return (
    <div className="relative space-y-6">
      {/* Filter Box */}
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] px-4 sm:px-6 py-4 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-[#050403] text-center lg:text-left">Slips Overview</h3>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
          {/* Search Input */}
          <div className="relative w-full sm:w-60">
            <SearchIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search slip #, payer, invoice #..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg pl-8 pr-8 py-2 text-xs font-medium outline-none focus:border-[#F95F07] focus:ring-1 focus:ring-[#F95F07]/20 text-gray-700 transition-all placeholder:text-gray-400"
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
              <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className="w-full sm:w-32.5 bg-white border border-gray-200 rounded-lg px-2 sm:px-3 py-2 text-xs font-medium outline-none focus:border-[#F95F07] focus:ring-1 focus:ring-[#F95F07]/20 text-gray-700 transition-all [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-40 hover:[&::-webkit-calendar-picker-indicator]:opacity-75 [&::-webkit-calendar-picker-indicator]:scale-110" />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
              <span className="text-[11px] sm:text-xs font-semibold text-[#050403] tracking-wide">To:</span>
              <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className="w-full sm:w-32.5 bg-white border border-gray-200 rounded-lg px-2 sm:px-3 py-2 text-xs font-medium outline-none focus:border-[#F95F07] focus:ring-1 focus:ring-[#F95F07]/20 text-gray-700 transition-all [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-40 hover:[&::-webkit-calendar-picker-indicator]:opacity-75 [&::-webkit-calendar-picker-indicator]:scale-110" />
            </div>
          </div>
          <button onClick={refresh} className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-[#F95F07]/10 hover:bg-[#F95F07]/15 text-[#F95F07] border-none px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer">
            <RefreshIcon size={13} className="shrink-0 text-[#F95F07]" />
            Refresh
          </button>
        </div>
      </div>

      {/* Table Box */}
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] overflow-hidden pt-4">
        {actionLoading ? (
          <TableSkeleton columns={8} hasBadgeColumn />
        ) : (
          <>
            {/* Desktop View */}
        <div className="hidden md:block w-full overflow-x-auto">
          <table className="min-w-200 w-full bg-white">
            <thead>
              <tr className="bg-gray-50/70 text-[#050403] text-xs font-semibold tracking-wide capitalize border-t border-b border-gray-100">
                <th className="pt-4 pb-3 px-4 text-left">#</th>
                <th className="pt-4 pb-3 px-4 text-left">Slip Number</th>
                <th className="pt-4 pb-3 px-4 text-left">Type</th>
                <th className="pt-4 pb-3 px-4 text-left">Payer Name</th>
                <th className="pt-4 pb-3 px-4 text-left">Date</th>
                <th className="pt-4 pb-3 px-4 text-left">Amount</th>
                <th className="pt-4 pb-3 px-4 text-left">Pending</th>
                <th className="pt-4 pb-3 pl-9 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginatedSlips.map((item, index) => (
                <tr key={item._id} className="border-b border-gray-100 hover:bg-gray-50/70 transition-all duration-150 text-[12.5px] font-medium text-[#050403]">
                  <td className="py-2.5 px-4">{startIndex + index + 1}</td>
                  <td className="py-2.5 px-4 font-semibold text-[#050403]">{item.slipNumber}</td>
                  <td className="py-2.25 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tight ${getPaymentOption(item) === "Partial" ? "bg-amber-100 text-amber-700" : getPaymentOption(item) === "Unpaid" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}>{getPaymentOption(item) === "Unpaid" ? "Not Paid" : getPaymentOption(item)}</span>
                  </td>
                  <td className="py-2.25 px-4">{item.payerName}</td>
                  <td className="py-2.25 px-4">{item.paymentDate ? new Date(item.paymentDate).toLocaleDateString() : "N/A"}</td>
                  <td className="py-2.25 px-4">{item.totalAmount} {currency}</td>
                  <td className="py-2.25 px-4 text-red-500">{item.pendingAmount} {currency}</td>
                  <td className="py-2.25 px-4">
                    <div className="flex items-center space-x-6">
                      <button onClick={() => handleEdit(item)} title="Edit" className="text-blue-500 hover:text-blue-600 transition-colors duration-150 cursor-pointer">
                        <PencilIcon size={14} />
                      </button>
                      <button onClick={() => deleteRequest(item._id)} title="Delete" className="text-red-500 hover:text-red-600 transition-colors duration-150 cursor-pointer">
                        <TrashIcon size={14} />
                      </button>
                      <PDFDownloadButton document={<SlipPDF data={item} company={companySettings} />} fileName={item.slipNumber} className="text-green-500 hover:text-green-600 transition-colors duration-150 cursor-pointer" title="Download">
                        <DownloadIcon size={14} />
                      </PDFDownloadButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View */}
        <div className="space-y-4 md:hidden p-4">
          {paginatedSlips.map((item) => (
            <div key={item._id} className="bg-white border border-gray-100 rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-bold text-[#F95F07] uppercase tracking-wider bg-[#F95F07]/10 px-2 py-0.5 rounded">Slip</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tight ${getPaymentOption(item) === "Partial" ? "bg-amber-100 text-amber-700" : getPaymentOption(item) === "Unpaid" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}>{getPaymentOption(item) === "Unpaid" ? "Not Paid" : getPaymentOption(item)}</span>
                  </div>
                  <h3 className="text-sm font-bold text-[#050403] tracking-tight mt-1">{item.slipNumber}</h3>
                  <p className="text-[10px] text-gray-400 font-semibold">{item.paymentDate ? new Date(item.paymentDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "N/A"}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-gray-400 font-medium block uppercase tracking-wider">Amount</span>
                  <span className="text-sm font-bold text-[#050403] block mt-0.5">{item.totalAmount} {currency}</span>
                  <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest mt-0.5">Pending: {item.pendingAmount} {currency}</p>
                </div>
              </div>

              <div className="bg-gray-50/50 rounded-lg p-3 flex items-center gap-3 border border-gray-100/50">
                <div className="w-8 h-8 rounded-full bg-[#050403]/5 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Payer</span>
                  <p className="text-xs font-bold text-gray-700 leading-tight">{item.payerName}</p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-3.5 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <button onClick={() => handleEdit(item)} title="Edit" className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-200 flex items-center justify-center cursor-pointer">
                    <PencilIcon size={13} />
                  </button>
                  <button onClick={() => deleteRequest(item._id)} title="Delete" className="w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200 flex items-center justify-center cursor-pointer">
                    <TrashIcon size={13} />
                  </button>
                  <PDFDownloadButton document={<SlipPDF data={item} company={companySettings} />} fileName={item.slipNumber} className="w-8 h-8 rounded-lg bg-green-50 text-green-500 hover:bg-green-500 hover:text-white transition-all duration-200 flex items-center justify-center cursor-pointer" title="Download">
                    <DownloadIcon size={13} />
                  </PDFDownloadButton>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Footer */}
        {totalEntries > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-4 sm:px-6 py-4 border-t border-gray-100 bg-white">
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
            title="Delete Payment Slip"
            message="Are you sure you want to delete"
            highlightText={selectedSlip ? `${selectedSlip.slipNumber}?` : "this slip?"}
            subMessage="This action cannot be undone."
          />
        )}
        {actionError && <ErrorDialog title="Action Failed" message={actionError} onClose={() => setActionError(null)} />}
        <Toast show={showToast} title="Slip Deleted" message={toastMessage} onClose={() => setShowToast(false)} />
      </div>
    </div>
  );
}
