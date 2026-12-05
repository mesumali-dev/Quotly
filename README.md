<div align="center">
  <img src="public/logo.svg" alt="Quotly Logo" width="240" />

  <h1>Quotly — AI Invoice Management System</h1>

  <p>
    A modern, full-stack billing, quotation, invoicing, payment slip, and client management portal built with Next.js App Router, TypeScript, Tailwind CSS, Sanity CMS, and React-PDF.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16-050403?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/React-19-050403?style=for-the-badge&logo=react&logoColor=F95F07" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-6-050403?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-F95F07?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/Sanity_CMS-Integrated-F95F07?style=for-the-badge&logo=sanity&logoColor=white" alt="Sanity CMS" />
  </p>
</div>

---

## Overview

**Quotly** streamlines business billing workflows from initial quotation to final payment receipt. Built with a server-first Next.js App Router architecture and a headless Sanity CMS backend, it pairs real-time financial analytics with instant branded A4 PDF generation.

---

## Key Features

| Module | Capabilities |
| :--- | :--- |
| **Dashboard** | KPI stat cards, revenue vs. received analytics (`Recharts`), period filtering, pending balance tracking, action-required alerts, and recent activity feed |
| **Quotations** | Create, edit, search, date-filter, one-click convert quotation to invoice, and export branded A4 PDFs |
| **Invoices** | Itemized billing with VAT calculation, automatic status/received amount tracking, convert-to-payment-slip workflow, and branded A4 PDF export |
| **Payment Slips** | Track `Full`, `Partial`, and `Not Paid` collections against invoices with instant payment receipt PDFs |
| **Clients** | Client directory with search, company type classification (`Self`, `Organization`, `Company`, `Custom`), contact details, and expandable addresses |
| **Company Settings** | Configurable organization branding, primary/secondary contacts & addresses, default VAT %, and default currency (`PKR` / `AED`) |
| **Terms & Conditions** | Rich-text T&C builder with ordering controls that attach dynamically to quotations and invoices |
| **Embedded Sanity Studio** | Built-in CMS studio available at `/studio` for direct document and schema inspection |

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Server Actions, Route Handlers)
- **UI & Styling:** React 19, Tailwind CSS v4, React Icons
- **Language:** TypeScript (strict type boundaries)
- **Backend / CMS:** Sanity CMS (`next-sanity`, `@sanity/client`, `@sanity/vision`)
- **PDF Generation:** `@react-pdf/renderer` (custom `Roboto` & `Arimo` A4 templates)
- **Data Visualization:** Recharts

---

## Project Structure

```text
quotly/
├── public/                     # Static assets, Quotly logos, SVG/ICO favicons, fonts
└── src/
    ├── app/
    │   ├── (auth)/             # Admin login page & auth layout
    │   ├── (portal)/           # Quotations, Invoices, Slips, Clients, Settings, Terms & Conditions
    │   ├── Dashboard/          # Executive analytics dashboard
    │   ├── studio/[[...tool]]/ # Embedded Sanity Studio
    │   ├── actions/            # Server Actions (auth, client, invoice, quotation, settings, slip, terms)
    │   └── api/                # REST Route Handlers (auth, clients, invoices, quotations, slips)
    ├── components/             # Feature UI & colocated logic.ts hooks
    ├── lib/                    # Server-side business logic & services
    ├── sanity/                 # Sanity client, env config, GROQ queries, schemas & structure
    ├── types/                  # Shared TypeScript interfaces & domain types
    └── utils/                  # Pure helpers (PDF rich text, number-to-words, formatting)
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
npm install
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
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser, or access the Sanity Studio at [http://localhost:3000/studio](http://localhost:3000/studio).

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build production application bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint checks across the codebase |
| `npx tsc --noEmit` | Run strict TypeScript type checking |

---

## Branch Workflow

- `main` — Production-ready core Quotly software
- `feat/quotly-ui-rebrand` — Core Quotly UI redesign, branding, PDFs, PKR defaults & PO removal release
- `feat/ai-plugin-connectors` — Isolated development branch for upcoming AI plugins and external connectors

---

<div align="center">
  Built for <strong>Quotly</strong> · AI Invoice Management System
</div>
