"use client";

import React from "react";
import {
  DeleteDialog,
  Loader,
  ErrorDialog,
  Toast,
  RefreshIcon,
  PencilIcon,
  TrashIcon,
  DownloadIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
} from "@/components/common/ui";
import PurchaseOrderPDF from "./Pdf/PurchaseOrderPDF";
import PDFDownloadButton from "./Pdf/PDFDownloadButton";
import { usePurchaseOrderContext } from "./PurchaseOrderContext";
import { usePurchaseOrdersList } from "./logic";
import type { PurchaseOrderStatus, PurchaseOrderTypes } from "@/types/purchaseOrderTypes";
import type { CompanySettings } from "@/types/settingsTypes";

interface ManagePurchaseOrderProps {
  initialOrders: PurchaseOrderTypes[];
  companySettings?: CompanySettings;
}

const STATUS_BADGE_STYLES: Record<PurchaseOrderStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Approved: "bg-blue-50 text-blue-700 border-blue-200",
  Received: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

export default function ManagePurchaseOrder({ initialOrders, companySettings }: ManagePurchaseOrderProps) {
  const { setIsEditing, setEditablePurchaseOrder } = usePurchaseOrderContext();
  const {
    searchQuery,
    setSearchQuery,
    isDebouncing,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    statusFilter,
    setStatusFilter,
    orders,
    totalCount,
    currentPage,
    setCurrentPage,
    totalPages,
    startIndex,
    actionLoading,
    actionError,
    setActionError,
    showDeleteDialog,
    deleteRequest,
    cancelDelete,
    confirmDelete,
    handleStatusChange,
    showToast,
    toastMessage,
    setShowToast,
    refresh,
  } = usePurchaseOrdersList({ initial: initialOrders });

  const handleEdit = (item: PurchaseOrderTypes) => {
    setEditablePurchaseOrder(item);
    setIsEditing(true);
  };

  const endIndex = Math.min(startIndex + orders.length, totalCount);

  return (
    <div className="relative space-y-6">
      {actionLoading && <Loader />}

      {/* <======< Filter & Search Header >======> */}
      <div className="bg-white rounded-lg border border-gray-100 shadow-sm px-4 sm:px-6 py-4 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-dark text-center lg:text-left">
            Purchase Orders Overview
          </h3>
          <p className="text-[11px] text-gray-400 text-center lg:text-left mt-0.5">
            Manage procurement, supplier orders & delivery status
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
          {/* Search Input */}
          <div className="relative w-full sm:w-56">
            <SearchIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search PO#, vendor, TRN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded pl-8 pr-8 py-2 text-xs font-medium outline-none focus:border-dark focus:ring-1 focus:ring-dark/20 text-gray-700 transition-all placeholder:text-gray-400"
            />
            {isDebouncing && (
              <span
                className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1 text-[10px] text-amber-600 font-semibold bg-amber-50 px-1.5 py-0.5 rounded animate-pulse"
                title="Searching after 1s of typing stop..."
              >
                1s...
              </span>
            )}
          </div>

          {/* Status Filter */}
          <div className="w-full sm:w-36">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded px-2.5 py-2 text-xs font-medium outline-none focus:border-dark focus:ring-1 focus:ring-dark/20 text-gray-700 transition-all cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Received">Received</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-2 gap-3 w-full sm:flex sm:flex-row sm:items-center sm:w-auto">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
              <span className="text-[11px] sm:text-xs font-semibold text-dark tracking-wide">From:</span>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full sm:w-32 bg-white border border-gray-200 rounded px-2 sm:px-3 py-2 text-xs font-medium outline-none focus:border-dark focus:ring-1 focus:ring-dark/20 text-gray-700 transition-all [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-40 hover:[&::-webkit-calendar-picker-indicator]:opacity-75 [&::-webkit-calendar-picker-indicator]:scale-110"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
              <span className="text-[11px] sm:text-xs font-semibold text-dark tracking-wide">To:</span>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full sm:w-32 bg-white border border-gray-200 rounded px-2 sm:px-3 py-2 text-xs font-medium outline-none focus:border-dark focus:ring-1 focus:ring-dark/20 text-gray-700 transition-all [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-40 hover:[&::-webkit-calendar-picker-indicator]:opacity-75 [&::-webkit-calendar-picker-indicator]:scale-110"
              />
            </div>
          </div>

          {/* Refresh Button */}
          <button
            onClick={refresh}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-primary/10 hover:bg-primary/20 text-primary border-none px-4 py-2 rounded text-xs font-bold transition-all duration-150 cursor-pointer"
          >
            <RefreshIcon size={13} className="shrink-0 text-primary" />
            Refresh
          </button>
        </div>
      </div>

      {/* <======< Table Box >======> */}
      <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden pt-4">
        {/* Desktop View */}
        <div className="hidden md:block w-full overflow-x-auto">
          <table className="min-w-225 w-full bg-white">
            <thead>
              <tr className="bg-gray-50/50 text-dark text-xs font-semibold tracking-wide capitalize border-t border-b border-gray-100">
                <th className="pt-4 pb-3 px-4 text-left">#</th>
                <th className="pt-4 pb-3 px-4 text-left">PO Number</th>
                <th className="pt-4 pb-3 px-4 text-left">Vendor / Supplier</th>
                <th className="pt-4 pb-3 px-4 text-left">Issue Date</th>
                <th className="pt-4 pb-3 px-4 text-left">Delivery Date</th>
                <th className="pt-4 pb-3 px-4 text-left">Amount</th>
                <th className="pt-4 pb-3 px-4 text-left">Status</th>
                <th className="pt-4 pb-3 pl-8 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-xs text-gray-400 font-medium">
                    No purchase orders found.
                  </td>
                </tr>
              ) : (
                orders.map((item, index) => {
                  const currentStatus = (item.status || "Pending") as PurchaseOrderStatus;
                  return (
                    <tr
                      key={item._id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-all duration-150 text-[12.5px] font-medium text-dark"
                    >
                      <td className="py-2.5 px-4">{startIndex + index + 1}</td>
                      <td className="py-2.5 px-4 font-bold text-dark">
                        <div>{item.poNumber}</div>
                        {item.poHeading && (
                          <div className="text-[10.5px] text-gray-400 font-normal line-clamp-1">{item.poHeading}</div>
                        )}
                      </td>
                      <td className="py-2.5 px-4">
                        <div className="font-semibold text-gray-800">{item.vendor?.name || "N/A"}</div>
                        {item.vendor?.company && (
                          <div className="text-[11px] text-gray-400">{item.vendor.company}</div>
                        )}
                        {item.vendor?.trn && (
                          <div className="text-[10px] text-gray-400 font-mono">TRN: {item.vendor.trn}</div>
                        )}
                      </td>
                      <td className="py-2.5 px-4 text-gray-600">
                        {item.issueDate ? new Date(item.issueDate).toLocaleDateString("en-US") : "N/A"}
                      </td>
                      <td className="py-2.5 px-4 text-gray-600">
                        {item.deliveryDate ? new Date(item.deliveryDate).toLocaleDateString("en-US") : "N/A"}
                      </td>
                      <td className="py-2.5 px-4 font-bold text-dark">
                        {item.totals?.grandTotal ?? "0.00"} {item.currency || "AED"}
                      </td>
                      <td className="py-2.5 px-4">
                        <select
                          value={currentStatus}
                          onChange={(e) => handleStatusChange(item._id, e.target.value as PurchaseOrderStatus)}
                          className={`text-[11px] font-bold border rounded-md px-2 py-1 outline-none cursor-pointer transition-colors ${
                            STATUS_BADGE_STYLES[currentStatus] || STATUS_BADGE_STYLES.Pending
                          }`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Approved">Approved</option>
                          <option value="Received">Received</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="py-2.5 px-4">
                        <div className="flex items-center space-x-5">
                          <button
                            onClick={() => handleEdit(item)}
                            title="Edit"
                            className="text-blue-500 hover:text-blue-600 transition-colors duration-150 cursor-pointer"
                          >
                            <PencilIcon size={14} />
                          </button>
                          <button
                            onClick={() => deleteRequest(item._id)}
                            title="Delete"
                            className="text-red-500 hover:text-red-600 transition-colors duration-150 cursor-pointer"
                          >
                            <TrashIcon size={14} />
                          </button>
                          <PDFDownloadButton
                            document={<PurchaseOrderPDF data={item} company={companySettings} />}
                            fileName={item.poNumber}
                            className="text-green-500 hover:text-green-600 transition-colors duration-150 cursor-pointer"
                            title="Download PDF"
                          >
                            <DownloadIcon size={14} />
                          </PDFDownloadButton>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* <======< Mobile Card View >======> */}
        <div className="space-y-4 md:hidden p-4">
          {orders.length === 0 ? (
            <div className="py-12 text-center text-xs text-gray-400 font-medium">
              No purchase orders found.
            </div>
          ) : (
            orders.map((item) => {
              const currentStatus = (item.status || "Pending") as PurchaseOrderStatus;
              return (
                <div
                  key={item._id}
                  className="bg-white border border-gray-100 rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300"
                >
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/5 px-2 py-0.5 rounded">
                        Purchase Order
                      </span>
                      <h3 className="text-sm font-bold text-dark tracking-tight mt-1">{item.poNumber}</h3>
                      <p className="text-[10px] text-gray-400 font-semibold">
                        Issue: {item.issueDate ? new Date(item.issueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "N/A"}
                      </p>
                      {item.deliveryDate && (
                        <p className="text-[10px] text-gray-500 font-medium">
                          Delivery: {new Date(item.deliveryDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-gray-400 font-medium block uppercase tracking-wider">Amount</span>
                      <span className="text-sm font-bold text-dark block mt-0.5">
                        {item.totals?.grandTotal ?? "0.00"} {item.currency || "AED"}
                      </span>
                      <div className="mt-2">
                        <select
                          value={currentStatus}
                          onChange={(e) => handleStatusChange(item._id, e.target.value as PurchaseOrderStatus)}
                          className={`text-[10px] font-bold border rounded px-1.5 py-0.5 outline-none cursor-pointer ${
                            STATUS_BADGE_STYLES[currentStatus] || STATUS_BADGE_STYLES.Pending
                          }`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Approved">Approved</option>
                          <option value="Received">Received</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50/50 rounded-lg p-3 border border-gray-100/50 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Vendor</span>
                      {item.vendor?.trn && (
                        <span className="text-[9px] text-gray-500 font-mono">TRN: {item.vendor.trn}</span>
                      )}
                    </div>
                    <p className="text-xs font-bold text-gray-700 leading-tight">{item.vendor?.name || "N/A"}</p>
                    {item.vendor?.company && (
                      <p className="text-[11px] text-gray-500">{item.vendor.company}</p>
                    )}
                    {item.vendor?.contact && (
                      <p className="text-[10px] text-gray-400">{item.vendor.contact}</p>
                    )}
                  </div>

                  <div className="flex justify-between items-center pt-3.5 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        title="Edit"
                        className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-200 flex items-center justify-center cursor-pointer"
                      >
                        <PencilIcon size={13} />
                      </button>
                      <button
                        onClick={() => deleteRequest(item._id)}
                        title="Delete"
                        className="w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200 flex items-center justify-center cursor-pointer"
                      >
                        <TrashIcon size={13} />
                      </button>
                    </div>

                    <PDFDownloadButton
                      document={<PurchaseOrderPDF data={item} company={companySettings} />}
                      fileName={item.poNumber}
                      className="inline-flex items-center gap-1.5 bg-primary text-white border border-primary px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-primary/95 transition-all duration-200 cursor-pointer shadow-sm shadow-primary/10"
                      title="Download PDF"
                    >
                      <DownloadIcon size={13} />
                      <span>PDF</span>
                    </PDFDownloadButton>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* <======< Pagination Footer >======> */}
        {totalCount > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-4 sm:px-6 py-4 border-t border-gray-100 bg-white">
            <div className="text-xs text-gray-500 font-medium">
              Showing {totalCount === 0 ? 0 : startIndex + 1} to {endIndex} of {totalCount} entries
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
                disabled={currentPage === 1}
                className="w-8 h-8 flex items-center justify-center rounded text-xs font-semibold bg-white text-gray-500 hover:bg-gray-50 border border-gray-200 disabled:opacity-40 disabled:hover:bg-white cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeftIcon size={14} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 flex items-center justify-center rounded text-xs font-semibold border transition-colors cursor-pointer ${
                    currentPage === page
                      ? "bg-primary text-white border-primary"
                      : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="w-8 h-8 flex items-center justify-center rounded text-xs font-semibold bg-white text-gray-500 hover:bg-gray-50 border border-gray-200 disabled:opacity-40 disabled:hover:bg-white cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRightIcon size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* <======< Delete Dialog >======> */}
      {showDeleteDialog && (
        <DeleteDialog
          onCancel={cancelDelete}
          onConfirm={confirmDelete}
          title="Delete Purchase Order"
          message="Are you sure you want to delete this purchase order?"
          subMessage="This action cannot be undone."
        />
      )}

      {/* <======< Error Dialog >======> */}
      {actionError && (
        <ErrorDialog
          title="Action Failed"
          message={actionError}
          onClose={() => setActionError(null)}
        />
      )}

      {/* <======< Toast Feedback >======> */}
      <Toast
        show={showToast}
        title="Purchase Order"
        message={toastMessage}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
}
