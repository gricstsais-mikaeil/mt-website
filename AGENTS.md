<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## MT Marketplace project rules

Read `docs/MT-MARKETPLACE-HANDOFF.md` before making product or architecture
changes. It is the shared record of implemented behavior, approved decisions,
open decisions, and roadmap. Keep it synchronized when material decisions or
implemented state change.

### Product truth

- MT Marketplace is a real commercial product, not a mockup.
- `/preview` is the Marketplace experience; `/` is still the legacy lottery
  site until the product owner decides otherwise.
- The current order form creates a browser-side `OrderDraft` only. Do not claim
  an order was sent or stored until server persistence is implemented and
  verified.
- Do not present unimplemented authentication, provider accounts, proposals,
  messaging, payment, settlement, or admin behavior as live.
- Do not invent providers, users, ratings, reviews, statistics, or other
  marketplace data.

### Approved MVP direction

The first operational MVP is manually operated by MT: real customer request,
server validation, database storage, tracking code, secure admin panel, and
manual matching with a specialist. Public provider registration, proposals,
internal chat, and online payment come later unless the product owner changes
the decision.

### Catalog and order model

- Keep categories and services data-driven in `app/data/service-catalog.ts`;
  do not duplicate catalog data across JSX components.
- Always preserve a custom request path outside the catalog.
- Preserve the distinction between category and order type.
- `quick_task` requires a fixed budget and deadline.
- `service_project` may use a fixed or quote-based budget and may have a
  flexible deadline.
- Amounts are Iranian rial (`IRR`), not toman.
- Preserve Persian/Arabic/English digit handling, Iranian mobile
  normalization, email validation, Jalali display, and Gregorian
  `YYYY-MM-DD` date values.

### Design

- Preserve the Soft Liquid light/premium/minimal/organic direction and the
  approved wolf mark in `public/mt-wolf-mark.svg`.
- Do not return the Marketplace to the legacy dark-neon treatment or reduce
  the brand to a generic text logotype.
- Preserve responsive behavior, readable contrast, accessibility, and
  reduced-motion support.

### Engineering and safety

- Inspect the branch, working tree, and relevant code before changing it.
- Prefer small, reviewable changes. Avoid broad rewrites without necessity.
- Keep business logic separate from presentation where practical.
- Avoid unnecessary `any`; preserve strict TypeScript behavior.
- Validate personal and order data on the server once a backend exists; client
  validation is never a security boundary.
- Never commit secrets, `.env` files, `.dev.vars`, API keys, tokens, private
  keys, passwords, cookies, or session data.
- Do not use force-push or destructive resets. Preserve the owner's local and
  uncommitted work.
- Do not commit, push, merge, deploy, create paid services, create API keys,
  or request new permissions beyond the product owner's explicit approval.

### ChatGPT collaboration

GitHub is the intermediary program for collaboration with ChatGPT. Record
proposals, implementation reports, review requests, structured reviews,
decisions, validation results, and remaining risks in the relevant issue or
pull request, and record durable decisions in
`docs/MT-MARKETPLACE-HANDOFF.md`. If ChatGPT cannot comment in GitHub directly,
the product owner relays its complete response for recording with attribution.

ChatGPT is an independent architecture reviewer; its recommendation is not
owner approval. Do not claim access to the owner's ChatGPT account or
conversation history. Any future ChatGPT/OpenAI connection must use an
officially supported route and secure credential storage; never request the
owner's ChatGPT password, browser cookies, email code, or session. A separate
OpenAI API key and billing require explicit owner approval before creation.

### Validation and reporting

After relevant changes, run as applicable:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Report what changed, which files changed, why, which tests ran, their results,
and any remaining risk or unfinished work. Distinguish errors from warnings
and identify whether a warning comes from active source or a legacy/backup
file.
