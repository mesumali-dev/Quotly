<div align="center">
  <img src="public/logo.svg" alt="Quotly Logo" width="240" />

  <h1>Quotly — AI Invoice Management System</h1>

  <p>
    A modern, full-stack billing, quotation, invoicing, payment slip, and client management portal built with Next.js App Router, TypeScript, Tailwind CSS, Sanity CMS, React-PDF, and an integrated Model Context Protocol (MCP) v2 AI Connector.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16-050403?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/React-19-050403?style=for-the-badge&logo=react&logoColor=F95F07" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-6-050403?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-F95F07?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/Sanity_CMS-Integrated-F95F07?style=for-the-badge&logo=sanity&logoColor=white" alt="Sanity CMS" />
    <img src="https://img.shields.io/badge/MCP_SDK-v2_+_OAuth_2.1-050403?style=for-the-badge" alt="MCP SDK v2 + OAuth 2.1" />
  </p>

  <p>
    <a href="https://quotly-invoice.vercel.app">Live Portal</a> •
    <a href="https://quotly-invoice.vercel.app/Connectors">AI Connectors Hub</a>
  </p>
</div>

---

## Overview

**Quotly** streamlines business billing workflows from initial quotation to final payment receipt. Built with a server-first Next.js App Router architecture and a headless Sanity CMS backend, it pairs real-time financial analytics with instant branded A4 PDF generation — and connects directly to **ChatGPT**, **Claude**, **Google Gemini**, and **Cursor** via the universal **Model Context Protocol (MCP)** standard.

---

## Key Features

| Module | Capabilities |
| :--- | :--- |
| **Dashboard** | KPI stat cards, revenue vs. received analytics (`Recharts`), period filtering, pending balance tracking, action-required alerts, and recent activity feed |
| **Quotations** | Create, edit, search, date-filter, one-click convert quotation to invoice, and export branded A4 PDFs |
| **Invoices** | Itemized billing with VAT calculation, automatic status/received amount tracking, convert-to-payment-slip workflow, and branded A4 PDF export |
| **Payment Slips** | Track `Full`, `Partial`, and `Not Paid` collections against invoices with instant payment receipt PDFs |
| **Clients** | Client directory with search, company type classification (`Self`, `Organization`, `Company`, `Custom`), contact details, and expandable addresses |
| **AI Connectors (`/Connectors`)** | Connect **ChatGPT**, **Claude**, **Gemini**, or **Cursor** via OAuth 2.1 or Bearer API keys (`qtly_...`), inspect AI activity logs, and test natural-language billing workflows |
| **Server-Side PDF API** | Signed token downloads (`/api/plugin/pdf/[type]/[id]`) powered by `@react-pdf/renderer` so AI chats return direct clickable PDF download links |
| **Company Settings** | Configurable organization branding, primary/secondary contacts & addresses, default VAT %, and default currency (`PKR` / `AED`) |
| **Terms & Conditions** | Rich-text T&C builder with ordering controls that attach dynamically to quotations and invoices |
| **Embedded Sanity Studio** | Built-in CMS studio available at `/studio` for direct document and schema inspection |

---

## AI Plugin & MCP Connector Architecture

Quotly implements the universal **MCP TypeScript SDK v2** (`@modelcontextprotocol/server` + `mcp-handler` + `zod`) alongside **OAuth 2.1 (PKCE `S256` + Dynamic Client Registration)** and **OpenAPI 3.1 Actions**:

- **Remote MCP Endpoint:** `/api/mcp` (Streamable HTTP)
- **OAuth 2.1 Discovery & Endpoints:**
  - `/.well-known/oauth-protected-resource` (RFC 9728)
  - `/.well-known/oauth-authorization-server` (RFC 8414)
  - `/api/oauth/register` (RFC 7591 Dynamic Client Registration)
  - `/oauth/authorize` & `/api/oauth/authorize` (Quotly-branded consent screen)
  - `/api/oauth/token` (PKCE code exchange & refresh tokens)
- **ChatGPT Custom GPT OpenAPI Schema:** `/api/plugin/openapi.json` & `/api/plugin/actions/[tool]`
- **Plugin Icon (256×256 PNG):** `/plugin-icon.png`

### Exposed MCP Tools

| Tool | Description |
| :--- | :--- |
| `get_company_context` | Fetch organization profile, default currency (`PKR`/`AED`), default VAT %, and saved Terms & Conditions |
| `list_clients` / `create_client` | Search existing clients or add new client records |
| `create_quotation` / `list_quotations` | Create auto-numbered (`QUO-XXXX`) quotations with VAT/totals/terms and return signed PDF download URLs |
| `convert_quotation_to_invoice` | Convert an existing quotation into an invoice (`INV-XXXX`) with a direct PDF download link |
| `create_invoice` / `list_invoices` | Create standalone invoices or list invoices with paid/pending balances and PDF links |
| `create_payment_slip` / `list_payment_slips` | Record `Full` / `Partial` / `Unpaid` slips (`SLIP-XXXX`) against invoices with receipt PDF links |
| `get_dashboard_summary` | Retrieve live billed, received, and pending metrics over 3, 6, or 12 months |

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Server Actions, Route Handlers)
- **UI & Styling:** React 19, Tailwind CSS v4, React Icons
- **Language:** TypeScript (strict type boundaries + Zod v4 schemas)
- **AI Protocol:** `@modelcontextprotocol/server` v2, `mcp-handler`, OAuth 2.1 PKCE
- **Backend / CMS:** Sanity CMS (`next-sanity`, `@sanity/client`, `@sanity/vision`)
- **PDF Generation:** `@react-pdf/renderer` (vector SVG logo, custom `Roboto` & `Arimo` A4 templates)
- **Data Visualization:** Recharts

---

## Project Structure

```text
quotly/
├── public/                         # Quotly SVG/PNG logos, 256x256 plugin-icon.png, favicons, fonts
└── src/
    ├── app/
    │   ├── (auth)/                 # Admin login page & auth layout
    │   ├── (portal)/               # Quotations, Invoices, Slips, Clients, Connectors, Settings, Terms
    │   ├── .well-known/            # RFC 9728 & RFC 8414 OAuth discovery metadata endpoints
    │   ├── Dashboard/              # Executive analytics dashboard
    │   ├── oauth/authorize/        # Branded OAuth 2.1 consent & login UI
    │   ├── studio/[[...tool]]/     # Embedded Sanity Studio
    │   ├── actions/                # Server Actions (auth, client, connectors, invoice, quotation, settings, slip, terms)
    │   └── api/                    # REST routes, /api/mcp, /api/oauth/*, and /api/plugin/*
    ├── components/                 # Feature UI & colocated logic.ts hooks
    ├── lib/                        # Server-side business logic & plugin/MCP/PDF services
    ├── sanity/                     # Sanity client, env config, GROQ queries, schemas & structure
    ├── types/                      # Shared TypeScript interfaces & domain types
    └── utils/                      # Pure helpers (PDF rich text, number-to-words, formatting)
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/mesumali-dev/Quotly.git
cd Quotly
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=your_sanity_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-12-05
SANITY_API_TOKEN=your_sanity_read_write_token

# Portal Authentication
ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=your_admin_password

# Optional AI Plugin Overrides
# QUOTLY_MCP_API_KEY=qtly_optional_static_key
# PLUGIN_SIGNING_SECRET=your_hmac_signing_secret
```

### 4. Run the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser, or access the Sanity Studio at [http://localhost:3000/studio](http://localhost:3000/studio).

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Start Next.js development server |
| `pnpm build` | Build production application bundle |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint checks across the codebase |
| `npx tsc --noEmit` | Run strict TypeScript type checking |

---

## Branch Workflow

- `main` — Production-ready Quotly portal with MCP v2 & OAuth 2.1 AI Connectors
- `feat/quotly-ui-rebrand` — Core Quotly UI redesign, branding, PDFs, PKR defaults & PO removal release
- `feat/ai-plugin-connectors` — Feature branch for MCP v2 connector, OAuth 2.1, and server-side PDF integration

---

<div align="center">
  Built for <strong>Quotly</strong> · AI Invoice Management System
</div>
