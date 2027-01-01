# MT Marketplace — Handoff

Last verified: 2027-01-02
Repository: `gricstsais-mikaeil/mt-website`
Development branch: `feat/mt-marketplace-mvp`
Audited development commit: `7f285175872e5bb79ca42d4099d5e4d5b0eb62e7`
Release branch: `main` at `b612fff80e4727beabd9d6bee9b0045b066eb037` during the audit

This document is the shared source of truth for the product owner, ChatGPT as
an independent architecture reviewer, and implementation agents. It separates
implemented behavior from proposals and roadmap items. Update it whenever a
material product, architecture, or release decision changes.

## Product vision

MT Marketplace is a general, scalable marketplace for services and work.
Customers should eventually be able to discover a service, create a request or
project, compare provider proposals, communicate with the selected provider,
receive the work, request revisions, and complete the order after approval.
Independent providers should eventually be able to register, publish a
profile and services, find relevant requests, submit proposals, accept work,
deliver output, and build ratings and reputation.

This is a real commercial product, not a visual mockup. Do not present
unimplemented backend, authentication, payment, or persistence behavior as if
it were live.

## Collaboration model

- **Product owner:** final decision-maker for product, user experience,
  commercial priorities, architecture changes with material impact, and
  release.
- **ChatGPT:** independent product/architecture reviewer. There is no direct
  access from implementation agents to the owner's ChatGPT conversation
  history; reviewed input is relayed by the owner and recorded here or in
  GitHub when it becomes a decision.
- **Implementation agent:** inspects the repository, implements approved
  changes in small reviewable steps, runs validation, and reports changed
  files, tests, risks, and unfinished work.

No important commit, push, merge, deployment, paid service, API key, or new
permission should be created without the product owner's explicit approval.
Secrets, passwords, tokens, cookies, and session data must never be placed in
chat, Git, issues, pull requests, or documentation.

The owner wants to explore connecting the implementation agent to ChatGPT.
That connection must use an officially supported route. A ChatGPT account
password, browser cookie, or session must never be shared. At the time of this
handoff, the implementation environment has no ready ChatGPT connector or
Sign in with ChatGPT route and cannot read the owner's ChatGPT history. The
official alternative is a separate OpenAI API connection with its own API key
and billing, created only after the owner approves the cost and enters the key
through secure credential storage. Until then, the owner relays ChatGPT's
review input and material decisions are recorded in this document or GitHub.

## Current implemented state

At the audited commit:

- `/` is still the older Persian lottery site with a dark visual identity.
- `/preview` contains the MT Marketplace experience.
- There are no API routes, server actions, database, authentication, storage,
  payment integration, provider accounts, or admin panel.
- The order form creates an `OrderDraft` in browser state only. The UI
  explicitly tells the user that the draft has not been sent to or stored on a
  server.
- Public provider registration is not active; the provider section says the
  provider network is still being prepared.
- `main` does not yet contain the Marketplace redesign commit.

### Implemented Marketplace behavior

- Soft Liquid light/premium visual direction.
- Approved wolf mark at `public/mt-wolf-mark.svg`.
- Hero concept: «یک نیاز، هزاران امکان، یک ارتباط درست».
- Service search, category filtering, mega menu, and mobile navigation.
- Eight categories and 12 active services in a data-driven catalog.
- Service-specific order fields and a custom request path outside the catalog.
- Two order types:
  - `quick_task`: fixed budget and deadline are required.
  - `service_project`: fixed or quote-based budget; deadline may be flexible.
- Budget amounts are Iranian rial (`IRR`), not toman.
- Persian/Arabic/English digit normalization, Iranian mobile normalization,
  email validation, Jalali date display, and Gregorian `YYYY-MM-DD` storage in
  the draft model.
- Reduced-motion handling and partial accessibility support.

## Architecture and key files

- Next.js 16.5.3, React 19.3.1, TypeScript, Tailwind CSS 4.
- GSAP 3.15.1 and `@gsap/react`.
- Cloudflare OpenNext and Wrangler are the preferred deployment path; Vercel is
  not the default deployment target.
- `app/page.tsx`: legacy lottery homepage.
- `app/preview/page.tsx`: Marketplace preview route.
- `app/components/marketplace/MarketplaceHome.tsx`: current Marketplace page,
  search, category, and order-draft UI.
- `app/components/marketplace/PersianDateField.tsx`: Jalali date field.
- `app/data/service-catalog.ts`: category and service catalog.
- `app/data/order-model.ts`: frontend `OrderDraft` contract.
- `app/data/iranian-input.ts`: digit, phone, email, and rial helpers.
- `app/preview/marketplace.css` and `app/preview/soft-liquid-theme.css`:
  Marketplace styling.
- `wrangler.jsonc`: Cloudflare Worker configuration for `mt-website`.

## Catalog rules

Current category IDs:

- `business`
- `technology`
- `creative`
- `translation`
- `education`
- `home`
- `events`
- `professional`

The catalog must remain data-driven. Adding a category or service should not
require duplicating service data across JSX components. A custom request path
must always remain available. Do not mix fabricated providers, users, ratings,
or statistics with real data.

## Design direction

Approved direction: **Soft Liquid — Light / Premium / Minimal / Organic**.

- Pearl and soft light backgrounds.
- White, ivory, lilac, lavender, mauve, and dusty-rose tones.
- Controlled soft-green accents.
- Layered liquid glass, soft shadows, subtle gradients, and purposeful motion.
- Real responsive behavior, readable contrast, accessibility, and reduced
  motion.
- Do not return to the legacy dark-neon treatment for Marketplace or reduce
  the brand to a generic text logotype.

## Approved MVP decision

On 2027-01-02, the product owner approved a manually operated MVP:

1. A customer submits a real service request.
2. The request is validated on the server and stored in a database.
3. The customer receives a tracking code.
4. The owner manages requests in a secure admin panel.
5. MT manually contacts the customer and matches the request with a suitable
   specialist.

Public provider registration, provider proposals, internal chat, and online
payment are later phases. This keeps the first release focused on real orders
and operational learning instead of building the full marketplace before
demand is validated.

## Proposed MVP architecture — pending final owner approval

Cloudflare D1 is the current recommendation for the manually operated MVP
because the application already targets Cloudflare OpenNext. D1 is Cloudflare's
managed SQLite-based database and fits the initial relational order data while
keeping hosting and database operations on one platform.

Supabase/Postgres remains the main alternative if the owner prefers to adopt
Postgres, managed authentication, storage, and row-level security from the
start, accepting an additional vendor and likely production cost sooner.

Before implementation, the owner must approve:

- D1 versus Supabase/Postgres.
- Admin authentication method.
- Notification channel for new orders and customer updates.
- Domain and whether Marketplace replaces `/`, uses a subdomain, or remains
  separate from the lottery site.
- Whether the GitHub repository should remain public.
- Data-retention and privacy rules for customer contact details and requests.

No paid plan, database, domain, or deployment should be created before that
approval.

## Roadmap

### Phase 0 — stabilization and documentation

- Connect GitHub through the official app and verify repository access.
- Add this handoff, project-specific agent rules, and an accurate README.
- Decide repository visibility and the future of the lottery homepage.

### Phase 1 — operational order MVP

- Server-side order creation and validation.
- Database schema and migrations.
- Tracking code and order status history.
- Secure admin panel for orders and catalog management.
- Rate limiting, anti-spam controls, audit log, and owner notifications.
- Automated tests for order, money, phone, and date logic; CI for typecheck,
  lint, tests, and build.

### Phase 2 — providers and proposals

- Provider registration and approval.
- Provider profiles, skills, and services.
- Relevant request discovery and proposal submission.
- Proposal selection, messaging, file delivery, and revision requests.

### Phase 3 — trust and money

- Reviews, ratings, and provider history.
- Payment, marketplace commission, refunds, and provider settlement after
  separate legal and financial approval.
- Disputes and financial reporting.

## Known technical debt and risks

- `MarketplaceHome.tsx` is a large multi-responsibility component. Split order
  form, discovery, navigation, and sections into focused modules before or
  during backend integration, without an unnecessary visual rewrite.
- Marketplace CSS is large and may contain overlapping rules. Avoid combining
  backend work with a broad CSS rewrite.
- Legacy lottery components and 3D/globe dependencies remain in the app.
  Remove or isolate them only after the owner decides the lottery site's
  future.
- There are no automated tests or CI workflows at the audited commit.
- Installing dependencies reported peer-dependency warnings for ESLint 10 and
  plugins from `eslint-config-next`; lint and build still passed. Resolve this
  in a separate controlled dependency change.
- Customer phone numbers and request details are personal data. Admin and
  provider access must be least-privilege and auditable.
- Holding customer funds until delivery has legal and financial implications
  and must not be enabled as a purely technical decision.

## Validation record

Run from the audited development branch on 2027-01-02:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

All three succeeded. The build produced static routes for `/`, `/preview`,
`/_not-found`, and `/icon.svg`. No tracked `.env` or secret-like file was
found during the audit.

## Change protocol

For each material change:

1. Inspect the current branch, working tree, and relevant code.
2. Explain the problem, proposed solution, affected files, and risks.
3. Obtain owner approval for material product, architecture, cost, or release
   decisions.
4. Implement the smallest coherent change.
5. Run typecheck, lint, relevant tests, and build.
6. Report changed files, validation results, and remaining risks.
7. Commit, push, open a pull request, merge, or deploy only within the scope
   the owner approved.
8. Update this handoff when decisions or implemented state change.
