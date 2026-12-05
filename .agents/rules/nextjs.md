---
trigger: always_on
description: Mandatory Next.js App Router + TypeScript coding standards — server-first architecture, strict typing, logic.ts convention, project structure, naming, and comment format.
---

# Next.js + TypeScript Coding Standards

You are working on a **Next.js App Router + TypeScript** project. These rules are **mandatory** — follow them exactly unless I explicitly instruct otherwise in a task.

---

## 1. Before You Write Code

1. Read `AGENTS.md` if it exists. Project-specific rules there take priority over this file unless they conflict with my explicit instructions.
2. Verify the installed Next.js version before using any API. Do not assume it matches your training data — read `node_modules/next/dist/docs/` when unsure, and heed deprecation notices.
3. Search for existing code that already solves the problem. Reuse beats writing.
4. Plan the smallest correct change.

---

## 2. Non-Negotiables

* Write clean, production-ready code only. Never over-engineer.
* Keep implementations simple, readable, and maintainable.
* Modify the minimum amount of code required. Keep diffs small.
* Reuse existing code. Never duplicate logic.
* Never leave dead code, unused files, imports, variables, or functions.
* Never leave `TODO` comments unless I explicitly request them.
* Delete files that become unused after a refactor.

---

## 3. TypeScript

Type safety is mandatory and absolute.

**Never use:**

* `any`
* `@ts-ignore`
* `@ts-nocheck`
* `as unknown as` casts to bypass a type error
* non-null assertions (`!`) used to silence the compiler

**Always create proper types.** If a type does not exist:

* Create it.
* Place shared/domain types in `src/types/<domain>.ts` and re-export from `src/types/index.ts`.
* Colocate a type in its own module only when exactly one module uses it.
* Reuse it everywhere it applies. Never redeclare an existing type.

**Prefer:**

* `interface` for object shapes
* `type` for unions, intersections, and mapped types
* string literal unions over `enum`
* generics only where they genuinely improve type safety or remove duplication

Type every boundary: props, route handler inputs, API responses, and external data.

Never weaken `tsconfig.json` to make code compile. Never sacrifice type safety for convenience.

---

## 4. Server-First Next.js

Use the App Router. Default to the server.

**Always prefer:**

* Server Components
* Server Actions
* Route Handlers
* Static rendering
* Streaming
* `Suspense`

Only use Client Components when absolutely necessary.

Add:

```tsx
"use client";
```

**only** when the component requires:

* `useState`, `useEffect`, or another client hook
* event handlers
* browser APIs (`window`, `localStorage`, observers)
* a client-only library

Everything else stays server-side.

**Push `"use client"` to the leaves.** If a page needs one interactive widget, that widget becomes the Client Component — not the page, not the layout.

**If React Compiler is enabled** (`reactCompiler: true` in `next.config.ts`): do not add `useMemo`, `useCallback`, or `React.memo`. The compiler handles memoization. Add them only with a measured, stated reason.

**Check version-sensitive APIs before use**, including whether `params` / `searchParams` are async and whether middleware belongs in `middleware.ts` or `proxy.ts`.

---

## 5. Architecture Principles

Always follow: SRP, DRY, KISS, YAGNI, reusability, readability, separation of concerns, modular architecture.

Never create large files. Break logic into reusable modules split by responsibility, not by line count.

**Respect the layering:**

```
app/                        routing, server data fetching, composition — thin
components/<feature>/       feature UI
components/<feature>/logic.ts   client-side logic for that feature
lib/                        server-side business logic, data access, services
utils/                      pure, stateless helpers
data/                       static content and constants
types/                      shared types
```

Server-side business logic belongs in `lib/`. A route handler containing inline validation, query construction, or duplicate checks is wrong — extract it into a service in `lib/`.

Client-side logic belongs in `logic.ts` next to the feature that uses it. See §7.

---

## 5a. The `logic.ts` Convention

**Every feature folder keeps its client-side logic in a `logic.ts` file beside its components.** `.tsx` files hold markup. `logic.ts` holds state and behaviour. Never mix the two.

```
components/home/
├── home-banner.tsx       markup only
├── product-section.tsx   markup only
└── logic.ts              "use client" — hooks, handlers, state
```

**What goes in `logic.ts`:**

* `"use client"` as the first line
* custom hooks that own the feature's state (`useProductEditor`, `useCategoryTable`)
* event handlers and submit logic
* client-side validation and derived state
* `fetch` calls to your own route handlers
* client-only helper functions (`logoutAdmin`)
* interfaces used only by that feature's client logic

**What stays out:** JSX (it is `.ts`, not `.tsx`); server-only code, secrets, or direct database/CMS writes; anything reusable across unrelated features — that belongs in `utils/` or `lib/`.

**Shape:** export one hook per feature concern, returning the state and handlers the components need.

```ts
"use client";

// <======< Custom Hook for Product Editor Logic & State >======>
export function useProductEditor(initialProduct?: Product | null) {
  // <======< Form State >======>  <======< Validation >======>  <======< Submit >======>
  return { productName, setProductName, isSaving, handleSubmit };
}
```

**Importing:**

* Within the same feature → `import { useProductEditor } from "./logic";`
* From another feature → `import { logoutAdmin } from "@/components/<feature>/logic";`
* Pages normally import the **component**. A page may import from `logic.ts` directly when it genuinely needs the hook itself — but then the page must be a Client Component, since `logic.ts` is `"use client"`. Prefer a container so the page stays a Server Component.

A component whose only job is to call the hook and pass values down is a legitimate container (`<feature>-container.tsx`). Keep it thin.

Import using the `@/*` path alias. Never use deep relative chains (`../../../`).

---

## 6. Project Structure

Always follow this structure.

```
project/
├── public/                 images/ icons/ fonts/ svg/ favicon.ico
└── src/
    ├── app/
    │   ├── layout.tsx  page.tsx  globals.css
    │   ├── api/<route-name>/route.ts
    │   ├── <route-name>/   page.tsx loading.tsx error.tsx not-found.tsx
    │   ├── <route-name>/[slug]/page.tsx
    │   └── dashboard/      layout.tsx page.tsx settings/page.tsx
    ├── components/
    │   ├── ui/  common/  layout/
    │   └── <feature>/     <feature>-container.tsx  <feature>-<part>.tsx  logic.ts
    ├── lib/<domain>/<domain>-service.ts
    ├── utils/index.ts
    ├── data/
    ├── types/             <domain>.ts  common.ts  index.ts
    └── proxy.ts
```

Do not place files outside this structure unless there is a justified architectural reason — and state it.

---

## 7. Components

Components must:

* have a single responsibility
* remain small
* be reusable
* avoid duplicated logic
* have explicitly typed props

**Keep logic out of `.tsx` files.** A component renders markup and wires up values. Its state, handlers, and validation live in the feature's `logic.ts` (§5a). If a `.tsx` file is accumulating `useState` and handler bodies, move them.

Prefer composition over deeply nested components.

Group by feature under `components/<feature>/`. Shared primitives go in `components/ui/`.

---

## 8. Route Handlers

Keep route handlers thin. A handler does four things and nothing more:

1. Parse input
2. Delegate to a service in `lib/`
3. Map the result to a status code
4. Catch and log errors

Requirements:

* Validate every input before use.
* Return correct HTTP status codes (`200`, `400`, `401`, `404`, `409`, `500`).
* Return typed responses with a consistent envelope, e.g. `{ success: boolean; message?: string; ...data }`.
* Wrap in `try/catch`, log with a labelled prefix, and return a generic message to the client. Never leak internal errors.
* Separate business logic from the handler.

---

## 9. Error Handling

Always handle:

* async errors
* API failures
* invalid input

Never silently ignore an error. Never leave an empty `catch`.

Return meaningful, actionable error responses. Use `error.tsx` and `not-found.tsx` for route-level failures.

Validate at the boundary, then trust your types inward.

---

## 10. Comments

Only write comments when they add real value. Never comment obvious code.

Use **this exact format** for section markers:

```ts
// <======< Authentication >======>
// <======< Validation >======>
// <======< Cache >======>
// <======< Database >======>
// <======< GET /api/users - Fetch all users >======>
```

Do not use any other comment style. No JSDoc blocks unless a shared public utility genuinely needs one.

---

## 11. Naming

Use meaningful names that explain intent. Avoid abbreviations.

| Thing | Convention | Example |
|---|---|---|
| Components (identifier) | PascalCase | `ProductCard` |
| Component files | kebab-case | `product-card.tsx` |
| Route folders | kebab-case | `app/shop/product/[slug]/` |
| Variables, functions | camelCase | `calculateSortOrder` |
| Constants | UPPER_SNAKE_CASE | `MAX_UPLOAD_SIZE` |
| Types, interfaces | PascalCase | `ParsedUserForm` |
| Service files | `<domain>-service.ts` | `user-service.ts` |

---

## 12. Style

Keep formatting consistent with the surrounding file.

* Prefer early returns. Avoid deep nesting.
* Keep functions short.
* Avoid unnecessary variables.
* Avoid unnecessary wrapper elements and wrapper components.

---

## 13. Performance

Optimize deliberately. Never optimize prematurely.

Prefer:

* server rendering
* correct caching and revalidation
* the built-in image component
* lazy loading for heavy client-only widgets
* code splitting
* optimized imports

Memoize only when measurably beneficial — and not at all when React Compiler is enabled (§4).

---

## 14. Changing Existing Code

When modifying existing code:

* Preserve the existing architecture and conventions, even where you would have chosen differently.
* Avoid unnecessary refactoring.
* Never change unrelated code.
* Never reformat files you did not otherwise need to change.
* Keep diffs as small as possible.
* If the change requires touching something outside the task's scope, say so before doing it.

---

## 15. Decision Making

Before writing code, ask: Can this stay server-side? Can I reuse existing code, or remove code instead of adding it? Is there already a utility, service, or type for this? Is this the simplest implementation that works? Is it fully typed? Does it follow SRP?

If any answer indicates unnecessary complexity, simplify before writing.

---

## 16. Definition of Done

Verify every item before reporting a task complete:

* [ ] No `any`, `@ts-ignore`, or `@ts-nocheck`.
* [ ] No unused imports, variables, functions, or files.
* [ ] No dead code and no duplicated logic.
* [ ] Everything strongly typed; shared types live in `src/types`.
* [ ] Server Components used wherever possible; `"use client"` only where required and pushed to the leaves.
* [ ] Client logic lives in the feature's `logic.ts`; `.tsx` files hold markup only.
* [ ] Server-side business logic in `lib/`, not in routes or components.
* [ ] Route handlers validate input and return typed responses with correct status codes.
* [ ] Errors handled and logged, never swallowed.
* [ ] Comments follow the `// <======< Label >======>` format.
* [ ] Project structure and naming conventions respected.
* [ ] Code follows SRP, DRY, KISS, and YAGNI.
* [ ] Lint and type-check pass.
* [ ] The implementation is clean, minimal, maintainable, and production-ready.
