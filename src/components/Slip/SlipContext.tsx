"use client";

import { SlipType } from "@/types/slipTypes";
import { createContext, useContext, useState } from "react";

interface SlipContextType {
  isEditing: boolean;
  editableSlip: SlipType | null;
  setIsEditing: (value: boolean) => void;
  setEditableSlip: (data: SlipType | null) => void;
}

const SlipContext = createContext<SlipContextType | undefined>(undefined);

export default function SlipProvider({ children }: { children: React.ReactNode }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editableSlip, setEditableSlip] = useState<SlipType | null>(null);

  return <SlipContext.Provider value={{ isEditing, setIsEditing, editableSlip, setEditableSlip }}>{children}</SlipContext.Provider>;
}

export const useSlipContext = () => {
  const context = useContext(SlipContext);
  if (!context) {
    throw new Error("useSlipContext must be used within a SlipProvider");
  }
  return context;
};
