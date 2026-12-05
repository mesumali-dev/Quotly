import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In | AL Jabal Technical Services",
  description:
    "Sign in to the AL Jabal Technical Services portal to manage quotations, invoices, and client projects.",
  keywords: [
    "AL Jabal Technical Services",
    "AL Jabal Tech",
    "Login",
    "Sign In",
    "Portal",
    "Technical Services",
  ],
  openGraph: {
    title: "Sign In | AL Jabal Technical Services",
    description:
      "Access your AL Jabal Technical Services Portal — manage quotations, invoices, and clients.",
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
