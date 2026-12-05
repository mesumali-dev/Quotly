import { NextRequest, NextResponse } from "next/server";
import { getPublicOrigin } from "mcp-handler";

// <======< GET /api/plugin/openapi.json - ChatGPT Custom GPT Actions Schema >======>
export async function GET(req: NextRequest) {
  const origin = getPublicOrigin(req).replace(/\/$/, "");

  const schema = {
    openapi: "3.1.0",
    info: {
      title: "Quotly AI Billing Connector",
      description:
        "Create quotations, invoices, payment slips, and manage clients in Quotly with automatic PDF download links.",
      version: "1.0.0",
    },
    servers: [{ url: origin }],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          description: "Generate a Quotly Connector API key from /Connectors",
        },
      },
      schemas: {
        LineItem: {
          type: "object",
          required: ["itemName", "itemRate", "itemQty"],
          properties: {
            itemName: { type: "string" },
            itemDescription: { type: "string" },
            itemRate: { type: "number" },
            itemQty: { type: "number" },
          },
        },
        CreateDocumentRequest: {
          type: "object",
          required: ["clientName", "items"],
          properties: {
            clientId: { type: "string" },
            clientName: { type: "string" },
            clientCompany: { type: "string" },
            clientContact: { type: "string" },
            clientAddress: { type: "string" },
            clientEmail: { type: "string" },
            heading: { type: "string" },
            issueDate: { type: "string" },
            validTill: { type: "string" },
            validDays: { type: "integer" },
            currency: { type: "string", enum: ["PKR", "AED"] },
            vatPercentage: { type: "number" },
            taxPercentage: { type: "number" },
            items: {
              type: "array",
              items: { $ref: "#/components/schemas/LineItem" },
            },
          },
        },
      },
    },
    security: [{ BearerAuth: [] }],
    paths: {
      "/api/plugin/actions/create-quotation": {
        post: {
          operationId: "createQuotation",
          summary: "Create a quotation in Quotly and return its PDF download URL",
          requestBody: {
            required: true,
            content: { "application/json": { schema: { $ref: "#/components/schemas/CreateDocumentRequest" } } },
          },
          responses: { "200": { description: "Quotation created with PDF link" } },
        },
      },
      "/api/plugin/actions/create-invoice": {
        post: {
          operationId: "createInvoice",
          summary: "Create an invoice in Quotly and return its PDF download URL",
          requestBody: {
            required: true,
            content: { "application/json": { schema: { $ref: "#/components/schemas/CreateDocumentRequest" } } },
          },
          responses: { "200": { description: "Invoice created with PDF link" } },
        },
      },
      "/api/plugin/actions/convert-quotation": {
        post: {
          operationId: "convertQuotationToInvoice",
          summary: "Convert an existing quotation (by ID or QUO-XXXX number) to an invoice",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    quotationId: { type: "string" },
                    quotationNumber: { type: "string" },
                  },
                },
              },
            },
          },
          responses: { "200": { description: "Converted invoice with PDF link" } },
        },
      },
      "/api/plugin/actions/create-slip": {
        post: {
          operationId: "createPaymentSlip",
          summary: "Create a payment slip and return its PDF download URL",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    invoiceNumber: { type: "string" },
                    payerName: { type: "string" },
                    payerContact: { type: "string" },
                    paymentMode: { type: "string", enum: ["Cash", "Bank", "Cheque", "Online"] },
                    paymentOption: { type: "string", enum: ["Full", "Partial", "Unpaid"] },
                    totalAmount: { type: "number" },
                    receivedAmount: { type: "number" },
                    paymentPurpose: { type: "string" },
                  },
                },
              },
            },
          },
          responses: { "200": { description: "Slip created with PDF link" } },
        },
      },
      "/api/plugin/actions/list-quotations": {
        post: {
          operationId: "listQuotations",
          summary: "List or search quotations in Quotly with PDF links",
          requestBody: {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { search: { type: "string" }, limit: { type: "integer" } },
                },
              },
            },
          },
          responses: { "200": { description: "Quotations list" } },
        },
      },
      "/api/plugin/actions/list-invoices": {
        post: {
          operationId: "listInvoices",
          summary: "List or search invoices in Quotly with PDF links",
          requestBody: {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { search: { type: "string" }, limit: { type: "integer" } },
                },
              },
            },
          },
          responses: { "200": { description: "Invoices list" } },
        },
      },
      "/api/plugin/actions/list-clients": {
        post: {
          operationId: "listClients",
          summary: "Search clients in Quotly",
          requestBody: {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { search: { type: "string" }, limit: { type: "integer" } },
                },
              },
            },
          },
          responses: { "200": { description: "Clients list" } },
        },
      },
      "/api/plugin/actions/dashboard-summary": {
        post: {
          operationId: "getDashboardSummary",
          summary: "Get live revenue, pending balances, and document counts from Quotly",
          requestBody: {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { periodMonths: { type: "integer", enum: [3, 6, 12] } },
                },
              },
            },
          },
          responses: { "200": { description: "Dashboard summary" } },
        },
      },
    },
  };

  return NextResponse.json(schema, {
    headers: { "Access-Control-Allow-Origin": "*" },
  });
}
