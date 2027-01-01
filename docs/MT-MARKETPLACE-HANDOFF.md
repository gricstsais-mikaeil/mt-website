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

The owner chose **GitHub as the intermediary program** for exchanging
information between the implementation agent and ChatGPT. A ChatGPT account
password, browser cookie, email code, or session must never be shared. At the
time of this handoff, the implementation environment has no ready ChatGPT
connector or Sign in with ChatGPT route and cannot read the owner's ChatGPT
history. A separate OpenAI API connection remains a future option only if the
owner approves its independent cost and enters the key through secure
credential storage.

### GitHub-mediated exchange protocol

GitHub is the shared, auditable workspace for code, decisions, questions, and
review. Private chat history is not the source of truth.

#### Roles in the exchange

1. **Owner** sets priorities and approves material product, architecture,
   cost, merge, and deployment decisions.
2. **Miki, the implementation agent,** inspects the real repository, creates
   focused branches and pull requests, writes implementation reports, runs
   validation, and applies approved corrections.
3. **ChatGPT, the independent reviewer,** reads the repository, pull request,
   diff, and handoff; challenges assumptions; identifies risks; and returns a
   structured review. ChatGPT does not silently change product decisions.

#### Where each kind of information belongs

- **Pull request:** one coherent implementation change, its diff, validation
  results, risks, review discussion, and approval state.
- **Issue:** a product question, architecture decision, bug, research task, or
  work item that is not yet ready to implement.
- **This handoff:** durable product truth, approved decisions, open decisions,
  implemented state, architecture, roadmap, and known risks.
- **`AGENTS.md`:** durable engineering and collaboration rules for future
  agents.
- **Commit message:** a short record of what changed and why.
- **Owner relay:** if ChatGPT cannot comment in GitHub directly, the owner
  pastes ChatGPT's complete response into the relevant pull request or gives
  it to Miki to record there with attribution.

Do not put secrets, customer personal data, private account details, or
unredacted production data in issues, pull requests, commits, or docs.

#### Standard work cycle

1. **Intake:** The owner states the outcome or approves the next phase.
2. **Inspection:** Miki checks the current branch, working tree, relevant
   code, existing issues/pull requests, and this handoff before proposing a
   change.
3. **Proposal:** For material work, Miki records the problem, options,
   recommendation, affected files, cost, security/privacy impact, and risks
   in an issue or pull-request description.
4. **Review:** ChatGPT reviews the proposal or diff and replies using the
   review format below.
5. **Owner decision:** The owner approves, rejects, or changes the proposal.
   A reviewer's recommendation is not approval by itself.
6. **Implementation:** Miki works on a focused branch, keeps changes small,
   and avoids unrelated refactors or visual rewrites.
7. **Validation:** Miki runs typecheck, lint, relevant tests, and build;
   checks the diff; and reports exact results and remaining risks.
8. **Pull request:** Miki opens or updates a pull request against the agreed
   development branch. The description states summary, scope, validation,
   risks, screenshots when UI changes, and what is explicitly not included.
9. **Correction loop:** ChatGPT and the owner review. Miki applies approved
   corrections on the same branch and replies to each material point with
   `fixed`, `not applicable`, or `needs owner decision`, plus evidence.
10. **Merge gate:** Merge only after owner approval and successful required
    checks. Merging into the development branch is separate from merging to
    `main`.
11. **Deployment gate:** Deployment is a separate owner-approved step with a
    named environment, domain, rollback plan, and post-deployment checks.
12. **Knowledge update:** After a material decision or release, update this
    handoff and close or update the related issue/pull request.

#### Message format from Miki to ChatGPT

Every review request should include:

- Context and link to the issue or pull request.
- Current branch and commit.
- What was implemented or proposed.
- Files changed.
- Validation commands and results.
- Known risks and unfinished work.
- Specific questions requiring review.
- Decisions that remain reserved for the owner.

#### Required review format from ChatGPT

ChatGPT should reply in Persian unless the owner asks otherwise, using:

- **تأیید:** points that are correct and safe to proceed with.
- **اصلاح لازم:** concrete problems, ordered by severity, with file/line or
  decision references and a recommended correction.
- **تصمیم باز:** choices only the owner can make, with options, trade-offs,
  cost, and a clear recommendation.
- **ریسک باقی‌مانده:** risks that remain even after corrections.

General praise without checking the diff, current code, security, data model,
and product scope is not a sufficient review.

#### Decision and disagreement handling

- Evidence from the current repository outranks assumptions from older chats.
- If ChatGPT's advice conflicts with the code, Miki explains the evidence and
  consequences instead of silently following either side.
- If Miki and ChatGPT disagree on architecture, both options and trade-offs
  are recorded for the owner. The owner decides.
- Once decided, the decision, date, reason, and consequences are recorded in
  this handoff. Do not reopen it without new evidence or owner instruction.

#### Branch and release rules

- Development integration branch: `feat/mt-marketplace-mvp` until the owner
  changes the branching strategy.
- Use focused branches such as `docs/...`, `feat/...`, `fix/...`, or
  `chore/...`.
- Pull requests normally target the development branch, not `main`.
- `main` is the release branch. Moving Marketplace work to `main` requires a
  separate owner-approved release pull request.
- A successful local build is not a deployment. A Cloudflare preview status
  must be reported exactly as observed; failed or not-deployed previews must
  not be described as live.

#### Current exchange status

- PR #1 contains the phase-zero handoff, project rules, and README.
- Miki's review request is recorded on PR #1.
- The next exchange step is ChatGPT's structured review of PR #1, especially
  the D1 versus Supabase/Postgres decision, admin authentication, order
  notifications, and corrections required before phase 1.
- Cloudflare's automatic preview for PR #1 was reported as failed and not
  deployed. Investigate that separately before any real deployment; do not
  treat it as a successful preview.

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

ChatGPT's independent review on PR #1 also recommended D1 for the current MVP,
conditional on a small technical vertical slice before the decision is fixed.
That review is architecture input, not owner approval for cost, merge, or
deployment.

### D1/OpenNext compatibility evidence

Verified locally on 2027-01-02:

- Next.js `16.5.3`, `@opennextjs/cloudflare` `^1.21.2`, and Wrangler
  `^4.177.0` are declared in `package.json`.
- The installed OpenNext adapter exports `getCloudflareContext`, which is the
  route-handler/server-side path for accessing Worker bindings such as D1.
- `next.config.ts` already calls `initOpenNextCloudflareForDev()`.
- `wrangler.jsonc` currently has no `d1_databases` binding; creating a remote
  D1 database and adding its ID require owner approval.
- `npx opennextjs-cloudflare build` succeeded locally and produced
  `.open-next/worker.js`.
- Cloudflare's automatic PR preview nevertheless reported failed/not
  deployed. The cause has not yet been verified from Cloudflare build logs,
  so preview/deployment readiness remains an open risk.

The D1 vertical slice must prove, in a non-production environment approved by
the owner: migration, order creation, authorized order read, status update,
duplicate/idempotency handling, error handling, and rollback or recovery
expectations. Keep D1-specific code behind a data-access boundary so a future
Postgres migration is not blocked by domain logic.

### Phase 1 security and data requirements

These requirements came from the PR #1 architecture review and must be part of
the phase 1 technical design:

- Server-side validation, input length/type limits, and text sanitization.
- Rate limiting and anti-spam controls on public order creation.
- Idempotency or duplicate-submission protection for retries/double clicks.
- Unguessable public tracking identifiers; never expose sequential database
  IDs as the only customer-facing secret.
- Order status history and an audit log for administrative events.
- Least-privilege admin access and server-side authorization for every admin
  operation. Hiding the admin URL is not a security control.
- Cloudflare Access may restrict who can reach the admin surface, but it does
  not replace application authorization, roles, permissions, or session
  protection.
- Explicit roles/permissions from the start, even if the MVP has one admin.
- Separate successful order persistence from notification delivery. Email or
  message failure must not delete or roll back a saved order; notification
  attempts, failures, and retries must be recorded.
- Data-retention, deletion, and customer data-access policy before production
  personal data is collected.
- Domain boundaries that allow Provider, Proposal, Delivery, Revision,
  Dispute, and Payment to be added later without a fundamental rewrite.
- Business logic in API/service and data layers, not only in UI components.

## Open Architecture Decisions

Status: **Pending owner decision** unless explicitly marked approved.

1. **Database:** Cloudflare D1 versus Supabase/Postgres after the D1 vertical
   slice and a cost/limit comparison.
2. **Admin access:** Cloudflare Access, application login, or both; number of
   admins and required roles.
3. **Notifications:** email, SMS, messaging app, or a combination; provider,
   sender domain/number, cost, and retry policy.
4. **Domain and routing:** Marketplace replaces `/`, uses a subdomain, or
   remains separate from the lottery site.
5. **Repository visibility:** keep GitHub repository public or make it
   private.
6. **Personal-data policy:** retention period, deletion process, customer
   access/correction requests, and who may view contact details.
7. **Cloudflare preview failure:** inspect build logs and fix preview/deploy
   configuration before any production deployment.
8. **Anti-spam method:** rate-limit thresholds and whether a challenge such
   as Turnstile is required at launch.

No paid plan, database, domain, secret, or deployment should be created before
the relevant owner approval.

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
