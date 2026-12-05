"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import type { PurchaseOrderTypes } from "@/types/purchaseOrderTypes";

interface PurchaseOrderContextType {
  isEditing: boolean;
  setIsEditing: (value: boolean) => void;
  editablePurchaseOrder: PurchaseOrderTypes | null;
  setEditablePurchaseOrder: (po: PurchaseOrderTypes | null) => void;
}

const PurchaseOrderContext = createContext<PurchaseOrderContextType | undefined>(undefined);

export function PurchaseOrderProvider({ children }: { children: ReactNode }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editablePurchaseOrder, setEditablePurchaseOrder] = useState<PurchaseOrderTypes | null>(null);

  return (
    <PurchaseOrderContext.Provider
      value={{
        isEditing,
        setIsEditing,
        editablePurchaseOrder,
        setEditablePurchaseOrder,
      }}
    >
      {children}
    </PurchaseOrderContext.Provider>
  );
}

export function usePurchaseOrderContext() {
  const context = useContext(PurchaseOrderContext);
  if (!context) {
    throw new Error("usePurchaseOrderContext must be used within a PurchaseOrderProvider");
  }
  return context;
}

export default PurchaseOrderProvider;
