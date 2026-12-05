import type { Metadata } from "next";
import { Roboto, Playfair_Display } from "next/font/google";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  style: ["normal"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

import "./globals.css";
import Providers from "./Providers";

export const metadata: Metadata = {
  title: "AL Jabal Technical Services | Portal",
  description: "AL Jabal Technical Services portal. Manage quotations, invoices, payment slips, and client activity.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased ${roboto.className} ${playfair.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
