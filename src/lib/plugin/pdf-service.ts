import path from "node:path";
import { Font, renderToBuffer, type DocumentProps } from "@react-pdf/renderer";
import type { ReactElement } from "react";
import InvoicePDF from "@/components/Invoice/Pdf/InvoicePDF";
import QuotationPDF from "@/components/Quotation/Pdf/QuotationPDF";
import SlipPDF from "@/components/Slip/Pdf/SlipPDF";
import { sanityClient } from "@/sanity/lib/sanityClient";
import { fetchCompanySettings } from "@/sanity/queries/settings";
import type { InvoiceTypes } from "@/types/invoiceTypes";
import type { QuotationTypes } from "@/types/quotationTypes";
import type { SlipType } from "@/types/slipTypes";
import type { PdfResourceType } from "./plugin-auth-service";

let serverFontsRegistered = false;

function ensureServerFontsRegistered() {
  if (serverFontsRegistered) return;
  const fontsDir = path.join(process.cwd(), "public", "fonts");

  Font.register({
    family: "Roboto",
    fonts: [
      { src: path.join(fontsDir, "Roboto-Regular.ttf"), fontWeight: 400 },
      { src: path.join(fontsDir, "Roboto-Medium.ttf"), fontWeight: 500 },
      { src: path.join(fontsDir, "Roboto-Bold.ttf"), fontWeight: 700 },
    ],
  });

  Font.register({
    family: "Arimo",
    fonts: [
      { src: path.join(fontsDir, "Arimo-Regular.ttf"), fontWeight: 400 },
      { src: path.join(fontsDir, "Arimo-Bold.ttf"), fontWeight: 700 },
    ],
  });

  serverFontsRegistered = true;
}

export interface RenderedPdfResult {
  buffer: Buffer;
  fileName: string;
}

// <======< Render Quotation / Invoice / Slip PDF Buffer on Server >======>
export async function renderResourcePdfBuffer(
  type: PdfResourceType,
  id: string,
): Promise<RenderedPdfResult | null> {
  ensureServerFontsRegistered();
  const company = await fetchCompanySettings();

  if (type === "quotation") {
    const quotation = await sanityClient.fetch<QuotationTypes | null>(
      `*[_type == "addQuotation" && _id == $id][0]`,
      { id },
    );
    if (!quotation) return null;

    const element = QuotationPDF({ data: quotation, company }) as ReactElement<DocumentProps>;
    const buffer = await renderToBuffer(element);
    return {
      buffer,
      fileName: `${quotation.quotationNumber || "quotation"}.pdf`,
    };
  }

  if (type === "invoice") {
    const [invoice, slips] = await Promise.all([
      sanityClient.fetch<InvoiceTypes | null>(
        `*[_type == "addInvoice" && _id == $id][0]`,
        { id },
      ),
      sanityClient.fetch<Array<Record<string, unknown>>>(`*[_type == "addSlip"]`),
    ]);
    if (!invoice) return null;

    const element = InvoicePDF({ data: invoice, company, slips: slips || [] }) as ReactElement<DocumentProps>;
    const buffer = await renderToBuffer(element);
    return {
      buffer,
      fileName: `${invoice.invoiceNumber || "invoice"}.pdf`,
    };
  }

  const slip = await sanityClient.fetch<SlipType | null>(
    `*[_type == "addSlip" && _id == $id][0]`,
    { id },
  );
  if (!slip) return null;

  const element = SlipPDF({ data: slip, company }) as ReactElement<DocumentProps>;
  const buffer = await renderToBuffer(element);
  return {
    buffer,
    fileName: `${slip.slipNumber || "payment-slip"}.pdf`,
  };
}
