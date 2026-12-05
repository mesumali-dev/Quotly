"use client";

import { InvoiceTypes } from "@/types/invoiceTypes";
import { createContext, useContext, useState } from "react";

interface InvoiceContextType {
  isEditing: boolean;
  editableInvoice: InvoiceTypes | null;
  setIsEditing: (value: boolean) => void;
  setEditableInvoice: (data: InvoiceTypes | null) => void;
}

const InvoiceContext = createContext<InvoiceContextType | undefined>(undefined);

export default function InvoiceProvider({ children }: { children: React.ReactNode }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editableInvoice, setEditableInvoice] = useState<InvoiceTypes | null>(null);

  return <InvoiceContext.Provider value={{ isEditing, editableInvoice, setIsEditing, setEditableInvoice }}>{children}</InvoiceContext.Provider>;
}

export const useInvoiceContext = () => {
  const context = useContext(InvoiceContext);
  if (!context) {
    throw new Error("useInvoiceContext must be used within an InvoiceProvider");
  }
  return context;
};
