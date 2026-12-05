"use client";

import { DeleteDialog, TableSkeleton, ErrorDialog, Toast, RefreshIcon, PencilIcon, TrashIcon, SearchIcon } from "@/components/common/ui";
import { useClientsContext } from "./ClientsContext";
import { useClientsList } from "./logic";
import type { clientsType } from "@/types/clientTypes";

interface ManageClientProps {
  initialClients: clientsType[];
}

export default function ManageClient({ initialClients }: ManageClientProps) {
  const { setIsEditing, setEditableClient } = useClientsContext();
  const { searchQuery, setSearchQuery, isDebouncing, clients, actionLoading, actionError, setActionError, showDeleteDialog, selectedDeleteId, deleteRequest, cancelDelete, confirmDelete, showToast, toastMessage, setShowToast, isExpandedAddress, toggleReadMore, refresh } = useClientsList({ initial: initialClients });

  const selectedClient = clients.find((item) => item._id === selectedDeleteId);

  const handleEdit = (item: clientsType) => {
    setEditableClient(item);
    setIsEditing(true);
  };

  return (
    <div className="relative space-y-6">
      {/* Overview Box */}
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] px-4 sm:px-6 py-4 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-[#050403] text-center lg:text-left">Clients Overview</h3>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
          {/* Search Input */}
          <div className="relative w-full sm:w-60">
            <SearchIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search client name, company, phone..."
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
          <button onClick={refresh} className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-[#F95F07]/10 hover:bg-[#F95F07]/15 text-[#F95F07] border-none px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer">
            <RefreshIcon size={13} className="shrink-0 text-[#F95F07]" />
            Refresh
          </button>
        </div>
      </div>

      {/* Table Box */}
      <div className="bg-white rounded-xl border border-slate-100/90 shadow-[0_8px_30px_rgb(0,0,0,0.03)] overflow-hidden pt-4">
        {actionLoading ? (
          <TableSkeleton columns={7} desktopBreakpoint="lg" />
        ) : (
          <>
            {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="min-w-200 w-full bg-white">
            <thead>
              <tr className="bg-gray-50/70 text-[#050403] text-xs font-semibold tracking-wide capitalize border-t border-b border-gray-100">
                <th className="pt-4 pb-3 px-4 text-left">#</th>
                <th className="pt-4 pb-3 px-4 text-left">Name</th>
                <th className="pt-4 pb-3 px-4 text-left">Company</th>
                <th className="pt-4 pb-3 px-4 text-left">Phone</th>
                <th className="pt-4 pb-3 px-4 text-left">Email</th>
                <th className="pt-4 pb-3 px-4 text-left">Address</th>
                <th className="pt-4 pb-3 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {clients && clients.length > 0 ? (
                clients.map((client, index) => (
                  <tr key={client._id} className="border-b border-gray-100 hover:bg-gray-50/70 transition-all duration-150 text-[12.5px] font-medium text-[#050403]">
                    <td className="py-2.5 px-4">{index + 1}</td>
                    <td className="py-2.5 px-4 font-semibold text-[#050403]">{client.clientName}</td>
                    <td className="py-2.5 px-4">{client.clientType}</td>
                    <td className="py-2.5 px-4">{client.clientPhone}</td>
                    <td className="py-2.5 px-4 text-gray-600">{client.clientEmail || "-"}</td>
                    <td className="py-2.5 px-4">
                      {isExpandedAddress[client._id] ? client.clientAddress : client.clientAddress.length > 18 ? client.clientAddress.slice(0, 18) + "..." : client.clientAddress}
                      {client.clientAddress.length > 18 && (
                        <button onClick={() => toggleReadMore(client._id)} className="ml-2 text-[#F95F07] hover:underline text-[10px] font-semibold cursor-pointer">
                          {isExpandedAddress[client._id] ? "less" : "more"}
                        </button>
                      )}
                    </td>
                    <td className="py-2.25 px-4">
                      <div className="flex items-center space-x-6">
                        <button onClick={() => handleEdit(client)} title="Edit" className="text-blue-500 hover:text-blue-600 transition-colors duration-150 cursor-pointer">
                          <PencilIcon size={14} />
                        </button>
                        <button onClick={() => deleteRequest(client._id)} title="Delete" className="text-red-500 hover:text-red-600 transition-colors duration-150 cursor-pointer">
                          <TrashIcon size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-4 text-center text-gray-500">
                    No clients found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile List View */}
        <div className="lg:hidden p-4 space-y-4">
          {clients && clients.length > 0 ? (
            clients.map((client, index) => (
              <div key={client._id} className="bg-white border border-gray-100 rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-[#F95F07] uppercase tracking-wider bg-[#F95F07]/10 px-2 py-0.5 rounded">Client</span>
                    <h3 className="text-sm font-bold text-[#050403] tracking-tight mt-1">{client.clientName}</h3>
                    <p className="text-[10px] text-gray-400 font-semibold">{client.clientType}</p>
                  </div>
                  <span className="text-xs font-bold text-gray-300">#{index + 1}</span>
                </div>

                <div className="bg-gray-50/50 rounded-lg p-3 flex flex-col gap-2.5 border border-gray-100/50">
                  <div className="flex items-center gap-2.5">
                    <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-xs text-gray-600 font-semibold">{client.clientPhone}</span>
                  </div>

                  {client.clientEmail && (
                    <div className="flex items-center gap-2.5 border-t border-gray-100/80 pt-2">
                      <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="text-xs text-gray-600 font-medium truncate">{client.clientEmail}</span>
                    </div>
                  )}

                  {client.clientAddress && (
                    <div className="flex items-start gap-2.5 border-t border-gray-100/80 pt-2">
                      <svg className="w-3.5 h-3.5 text-gray-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                        {isExpandedAddress[client._id] ? client.clientAddress : client.clientAddress.length > 18 ? client.clientAddress.slice(0, 18) + "..." : client.clientAddress}
                        {client.clientAddress.length > 18 && (
                          <button onClick={() => toggleReadMore(client._id)} className="ml-1 text-[#F95F07] hover:underline font-semibold cursor-pointer">
                            {isExpandedAddress[client._id] ? "less" : "more"}
                          </button>
                        )}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleEdit(client)} title="Edit" className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-200 flex items-center justify-center cursor-pointer">
                      <PencilIcon size={13} />
                    </button>
                    <button onClick={() => deleteRequest(client._id)} title="Delete" className="w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200 flex items-center justify-center cursor-pointer">
                      <TrashIcon size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 text-xs py-10 font-bold uppercase tracking-widest">No clients found</p>
          )}
        </div>
          </>
        )}
      </div>

      {/* Dialogs */}
      {showDeleteDialog && (
        <DeleteDialog
          onCancel={cancelDelete}
          onConfirm={confirmDelete}
          title="Delete Client"
          message="Are you sure you want to delete"
          highlightText={selectedClient ? `${selectedClient.clientName}?` : "this Client?"}
          subMessage="This action cannot be undone."
        />
      )}
      {actionError && <ErrorDialog title="Action Failed" message={actionError} onClose={() => setActionError(null)} />}
      <Toast show={showToast} title="Client Deleted" message={toastMessage} onClose={() => setShowToast(false)} />
    </div>
  );
}
