# AGENTS.md

## Cursor Cloud specific instructions

This repo is a single **Next.js 15 (App Router) + TypeScript** app called `cotiza` (a Spanish B2B quote/lead wizard for Chekkos). There is no database, no backend service beyond the Next.js app itself, and no automated test suite. Standard commands live in `package.json` (`dev`, `build`, `start`, `lint`) and setup is documented in `README.md`.

### Running / testing

- Dev server: `npm run dev` (Next.js + Turbopack) on `http://localhost:3000`. The update script does not start it; launch it yourself in a tmux session.
- Lint: `npm run lint`. Build: `npm run build`. There is no `test` script — verification is manual (walk the wizard, or `POST /api/lead`).
- End-to-end smoke test without the browser: `POST /api/lead` with a valid JSON body returns `{"ok":true,...}`. Valid payload shape (validated by Zod in `lib/schema.ts`): `category` ∈ lectores/impresoras/rfid/redes/computadoras/otro, `quantity` int 1–9999, `budget` ∈ lt_20k/20k_50k/50k_100k/gt_100k, `timing` ∈ urgente/30_dias/60_dias/cotizando, `fullName` (≥3), `company` (≥2), `phone` (10-digit MX), `email`, `privacyAccepted: true`.

### Non-obvious gotchas

- `.env.local` is required for the app to pick up env vars locally; create it with `cp .env.example .env.local` (this is committed-in-example, not present by default and git-ignored). The update script handles this idempotently.
- The email (Resend) and WhatsApp (OpenWA) integrations **soft-fail by design**. With no `RESEND_API_KEY`, the lead is just logged to the dev-server console and the API still returns `ok: true`. With no `OPENWA_BASE_URL`/`OPENWA_API_KEY`, the API send is skipped and the browser still opens a `wa.me` link. So the full wizard flow works end-to-end with zero secrets configured — no secrets are needed for local development/testing.
- Submitting the wizard opens a WhatsApp `wa.me` tab in the browser in addition to firing `POST /api/lead`; this is expected behavior, not an error.
