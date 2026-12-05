import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Payment Slip | Quotly",
  description: "Record a new payment slip — capture payer, payment mode, and amounts for Quotly.",
};

export default function AddSlipLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
