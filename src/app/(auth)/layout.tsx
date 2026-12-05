import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In | Quotly",
  description:
    "Sign in to Quotly — an AI-based invoice management system to manage quotations, invoices, and client projects.",
  keywords: [
    "Quotly",
    "AI Invoice Management",
    "Login",
    "Sign In",
    "Portal",
    "Invoicing",
  ],
  openGraph: {
    title: "Sign In | Quotly",
    description:
      "Access your Quotly AI Invoice Management Portal — manage quotations, invoices, and clients.",
    type: "website",
  },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
