"use client";

import { useState } from "react";
import BaseDialog, { DialogHeader } from "./BaseDialog";

interface PaymentDialogProps {
  invoiceNumber: string;
  pendingAmount: number;
  currency?: "AED" | "PKR";
  onCancel: () => void;
  onSave: (amount: number, paymentMode: string) => void;
  loading?: boolean;
}

const PAYMENT_MODES = ["Cash", "Bank Transfer", "Cheque", "Online"] as const;

export default function PaymentDialog({ invoiceNumber, pendingAmount, currency = "AED", onCancel, onSave, loading = false }: PaymentDialogProps) {
  const [receivedAmount, setReceivedAmount] = useState("");
  const [paymentMode, setPaymentMode] = useState<(typeof PAYMENT_MODES)[number]>("Cash");
  const [error, setError] = useState("");

  const handleSave = () => {
    const amount = Number(receivedAmount);
    if (!receivedAmount || Number.isNaN(amount) || amount <= 0) {
      setError("Enter a valid amount");
      return;
    }
    if (amount > pendingAmount) {
      setError("Amount cannot exceed pending balance");
      return;
    }
    setError("");
    onSave(amount, paymentMode);
  };

  return (
    <BaseDialog onClose={onCancel}>
      <DialogHeader
        icon={
          <svg className="w-7 h-7 animate-pulse-subtle" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
          </svg>
        }
        iconContainerClassName="bg-primary/10 border border-primary/20 text-primary"
        title="Record Payment"
      />

      <div className="space-y-3 text-sm py-2">
        <div className="flex justify-between items-center">
          <span className="text-muted tracking-wide text-xs">Invoice</span>
          <span className="text-primary font-semibold tracking-wide text-xs select-all">{invoiceNumber}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-muted tracking-wide text-xs">Pending</span>
          <span className="text-dark font-medium tracking-wide text-xs">{pendingAmount.toLocaleString()} {currency}</span>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold text-dark tracking-wide block">Received Amount</label>
        <input
          type="number"
          value={receivedAmount}
          onChange={(e) => {
            setReceivedAmount(e.target.value);
            setError("");
          }}
          placeholder="0"
          min={1}
          max={pendingAmount}
          disabled={loading}
          className="w-full bg-white border border-gray-200 rounded-md px-3 py-2.5 text-sm font-medium text-dark outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-gray-300 disabled:opacity-50"
        />
        {error && <p className="text-[11px] text-red-500 font-medium tracking-wide">{error}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold text-dark tracking-wide block">Payment Mode</label>
        <select value={paymentMode} onChange={(e) => setPaymentMode(e.target.value as (typeof PAYMENT_MODES)[number])} disabled={loading} className="w-full bg-white border border-gray-200 rounded-md px-3 py-2.5 text-sm font-medium text-dark outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all disabled:opacity-50 cursor-pointer appearance-none">
          {PAYMENT_MODES.map((mode) => (
            <option key={mode} value={mode}>
              {mode}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1">
        <button onClick={onCancel} disabled={loading} className="py-2 bg-white text-gray-700 text-[13px] font-medium tracking-wide rounded-md hover:bg-gray-50 border border-gray-200 transition-all duration-200 cursor-pointer flex items-center justify-center disabled:opacity-50">
          Cancel
        </button>
        <button onClick={handleSave} disabled={loading} className="py-2 bg-primary hover:bg-primary/90 text-white text-[13px] font-medium tracking-wide rounded-md transition-all duration-200 cursor-pointer flex items-center justify-center disabled:opacity-50">
          {loading ? (
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          ) : (
            "Save"
          )}
        </button>
      </div>
    </BaseDialog>
  );
}
