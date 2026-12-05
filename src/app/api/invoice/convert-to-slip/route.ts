import { NextRequest, NextResponse } from "next/server";
import { sanityClient } from "@/sanity/lib/sanityClient";

interface ConvertToSlipPayload {
  invoiceId?: string;
  receivedAmount?: number | string;
  paymentMode?: string;
  paymentDate?: string;
}

interface ExistingSlipRecord {
  lastReceived?: number | string;
}

// <======< POST /api/invoice/convert-to-slip >======>
export async function POST(req: NextRequest) {
  try {
    const body: ConvertToSlipPayload = await req.json();
    const { invoiceId, receivedAmount, paymentMode, paymentDate } = body;

    if (!invoiceId) {
      return NextResponse.json(
        { success: false, message: "Invoice ID is required." },
        { status: 400 }
      );
    }

    // <======< Fetch Invoice >======>
    const invoice = await sanityClient.fetch(
      `*[_type == "addInvoice" && _id == $invoiceId][0]`,
      { invoiceId }
    );

    if (!invoice) {
      return NextResponse.json(
        { success: false, message: "Invoice not found." },
        { status: 404 }
      );
    }

    // <======< Calculate Balance >======>
    const existingSlips: ExistingSlipRecord[] = await sanityClient.fetch(
      `*[_type == "addSlip" && (invoiceId == $invoiceId || refInvoiceNumber == $invoiceNumber)]`,
      { invoiceId, invoiceNumber: invoice.invoiceNumber }
    );
    const totalReceivedSoFar = existingSlips.reduce(
      (sum: number, s: ExistingSlipRecord) => sum + (Number(s.lastReceived) || 0),
      0
    );
    const invoiceGrandTotal = Number(invoice.totals?.grandTotal) || 0;
    const outstanding = Math.max(0, invoiceGrandTotal - totalReceivedSoFar);

    if (outstanding <= 0) {
      return NextResponse.json(
        { success: false, message: "This invoice is already fully paid." },
        { status: 400 }
      );
    }

    const received = receivedAmount ? Number(receivedAmount) : 0;
    const newPending = Math.max(0, outstanding - received);
    const paymentOption = newPending === 0 ? "Full" : received > 0 ? "Partial" : "Unpaid";

    // <======< Generate Slip Number >======>
    const latestSlip = await sanityClient.fetch(
      `*[_type == "addSlip"] | order(slipNumber desc)[0]`
    );
    let nextNumber = 1;
    if (latestSlip?.slipNumber) {
      const numericPart = parseInt(latestSlip.slipNumber.replace(/[^\d]/g, ""), 10);
      nextNumber = numericPart + 1;
    }
    const nextSlipNumber = `SLIP-${String(nextNumber).padStart(4, "0")}`;

    // <======< Create Slip Record >======>
    const newSlip = await sanityClient.create({
      _type: "addSlip",
      invoiceId,
      refInvoiceNumber: invoice.invoiceNumber,
      slipNumber: nextSlipNumber,
      paymentDate: paymentDate || new Date().toISOString().split("T")[0],
      payerName: invoice.client?.name || "",
      payerContact: invoice.client?.contact || "",
      paymentMode: paymentMode || "Cash",
      totalAmount: Number(invoiceGrandTotal) || 0,
      relatedInvoice: invoice.invoiceNumber,
      totalReceived: Number(totalReceivedSoFar + received) || 0,
      lastReceived: received,
      pendingAmount: Number(newPending) || 0,
      paymentPurpose: "",
      paymentOption,
    });

    return NextResponse.json(
      { success: true, message: "Slip created successfully.", slip: newSlip },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/invoice/convert-to-slip] Error:", error);
    return NextResponse.json(
      { success: false, message: "An error occurred while converting invoice to slip." },
      { status: 500 }
    );
  }
}
