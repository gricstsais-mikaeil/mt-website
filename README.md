# MT Marketplace

MT Marketplace is a Persian marketplace for services and work. The current
development branch contains the Soft Liquid Marketplace experience at
`/preview`, a data-driven catalog of eight categories and 12 active services,
and a client-side order-draft flow for Quick Tasks and Service Projects.

The root route `/` still contains the older lottery site. The order form does
not yet send or store requests on a server: there is currently no backend,
database, authentication, provider account system, admin panel, or payment
integration. The approved next product step is a manually operated MVP with
real order submission, database storage, tracking codes, and a secure admin
panel.

Read [docs/MT-MARKETPLACE-HANDOFF.md](docs/MT-MARKETPLACE-HANDOFF.md) before
making product or architecture changes. It records implemented behavior,
approved decisions, open decisions, risks, and the roadmap.

## Stack

- Next.js 16.5.3
- React 19.3.1
- TypeScript
- Tailwind CSS 4
- GSAP
- Cloudflare OpenNext and Wrangler

Cloudflare OpenNext is the preferred deployment path. Vercel is not the
default deployment target for this project.

## Local development

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Then open:

- `http://localhost:3000/` for the legacy lottery site
- `http://localhost:3000/preview` for MT Marketplace

## Validation

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deployment

The repository contains Cloudflare OpenNext and Wrangler configuration, but
deployment is a release decision. Do not deploy, merge to `main`, create paid
services, or add secrets without the product owner's explicit approval.
Environment files and credentials must never be committed to Git.
