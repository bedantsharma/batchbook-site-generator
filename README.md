# batchbook-site-generator

Tier 2 fallback for Task F.8: generates a real, crawler-visible business page
for BatchBook owners on a wildcard subdomain (`{slug}.batchbook.in`), for
owners who won't self-serve a Tier 1 site (Google Sites/Carrd) themselves.

One Vercel serverless function (`api/[[...slug]].js`) reads the `Host`
header, fetches `GET {BATCHBOOK_API_BASE_URL}/public/institute/{slug}` from
the BatchBook backend, and renders server-side HTML — no client-side JS
needed for content, since Razorpay's site-approval crawler must see real
rendered content.

## Local development

```bash
npm install -g vercel   # if not already installed
cp .env.example .env
# edit .env: point BATCHBOOK_API_BASE_URL at your local `uvicorn` (e.g. http://localhost:8000)
vercel dev
```

Then in another terminal, simulate a subdomain request:

```bash
curl -H "Host: some-test-slug.batchbook.in" http://localhost:3000/
```

## Tests

```bash
npm test
```

## Deploying (manual steps — not automated)

1. Push this repo to GitHub (`github.com/bedantsharma/batchbook-site-generator`).
2. Import it as a new Vercel project.
3. Set `BATCHBOOK_API_BASE_URL=https://api.batchbook.in` in the Vercel project's
   environment variables.
4. In Namecheap (Advanced DNS for `batchbook.in`), add a `*` CNAME record
   pointing at the target Vercel gives you for this project — same pattern
   used for the `bedant-classes` CNAME, just wildcarded.
5. In Vercel → Project → Settings → Domains, add `*.batchbook.in`.
6. Content for any given institute is entered via BatchBook's
   `POST /admin/institute/{institute_id}/generate-site` endpoint (see
   `PhaseF.md` Task F.8 and `docs/superpowers/specs/2026-07-06-f8-tier2-site-generator-design.md`
   in the main BatchBook repo) — not through this repo.
