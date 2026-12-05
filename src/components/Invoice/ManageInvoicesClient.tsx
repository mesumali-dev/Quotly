"use client";

import { useCallback } from "react";
import { ChevronRightIcon } from "@/components/common/ui";
import { useInvoiceContext } from "./InvoiceContext";
import ManageInvoice from "./ManageInvoice";
import EditInvoiceForm from "./EditInvoiceForm";
import type { InvoiceTypes } from "@/types/invoiceTypes";
import type { clientsType } from "@/types/clientTypes";
import type { CompanySettings } from "@/types/settingsTypes";
import type { Term } from "@/sanity/queries/terms";

type SlipRecord = Record<string, unknown>;

interface ManageInvoicesClientProps {
  initialInvoices: InvoiceTypes[];
  clients: clientsType[];
  companySettings?: CompanySettings;
  slips: SlipRecord[];
  terms?: Term[];
}

export default function ManageInvoicesClient({ initialInvoices, clients, companySettings, slips, terms }: ManageInvoicesClientProps) {
  const { isEditing, editableInvoice, setIsEditing, setEditableInvoice } = useInvoiceContext();

  const handleEditDone = useCallback(() => {
    setIsEditing(false);
    setEditableInvoice(null);
  }, [setIsEditing, setEditableInvoice]);

  return (
    <div className="px-4 pt-2.5 pb-4 sm:px-6 sm:pt-4 sm:pb-6 lg:px-8 lg:pt-5 lg:pb-8 space-y-6 lg:space-y-10 min-h-[calc(100vh-56px)] flex flex-col min-w-0">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-lg sm:text-[22px] font-bold tracking-wide text-[#050403] capitalize">{isEditing ? "Edit Invoice" : "Manage Invoices"}</h2>
          <div className="flex items-center gap-1.5 text-xs text-muted font-medium">
            <span>Dashboard</span>
            <ChevronRightIcon size={10} className="text-gray-400 shrink-0" />
            <span>Invoice</span>
            <ChevronRightIcon size={10} className="text-gray-400 shrink-0" />
            <span className="text-[#050403] font-semibold">{isEditing ? "Edit Invoice" : "Manage Invoices"}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full flex flex-col">{isEditing && editableInvoice ? <EditInvoiceForm invoice={editableInvoice} clients={clients} onDone={handleEditDone} terms={terms} /> : <ManageInvoice initialInvoices={initialInvoices} companySettings={companySettings} slips={slips} />}</div>
    </div>
  );
}
