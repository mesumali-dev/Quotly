"use client";

import { clientsType } from "@/types/clientTypes";
import { createContext, useState, useContext } from "react";

interface ClientContextType {
  isEditing: boolean;
  setIsEditing: (value: boolean) => void;
  editableClient: clientsType | null;
  setEditableClient: (data: clientsType | null) => void;
}

const ClientsContext = createContext<ClientContextType | undefined>(undefined);

export default function ClientProvider({ children }: { children: React.ReactNode }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editableClient, setEditableClient] = useState<clientsType | null>(null);

  return <ClientsContext.Provider value={{ isEditing, setIsEditing, editableClient, setEditableClient }}>{children}</ClientsContext.Provider>;
}

export function useClientsContext() {
  const context = useContext(ClientsContext);
  if (!context) {
    throw new Error("useClientsContext must be used within a ClientsProvider");
  }
  return context;
}
