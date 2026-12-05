import ClientProvider from "@/components/Client/ClientsContext";
import InvoiceProvider from "@/components/Invoice/InvoiceContext";
import QuotationProvider from "@/components/Quotation/QuotationContext";
import SlipProvider from "@/components/Slip/SlipContext";
import React from "react";

function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SlipProvider>
      <QuotationProvider>
        <ClientProvider>
          <InvoiceProvider>{children}</InvoiceProvider>
        </ClientProvider>
      </QuotationProvider>
    </SlipProvider>
  );
}

export default Providers;
