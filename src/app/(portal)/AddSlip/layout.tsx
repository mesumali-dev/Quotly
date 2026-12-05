import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Payment Slip | AL Jabal Technical Services",
  description: "Record a new payment slip — capture payer, payment mode, and amounts for AL Jabal Technical Services.",
};

export default function AddSlipLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
