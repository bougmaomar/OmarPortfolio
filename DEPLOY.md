# Deploying to Cloudflare Pages

This site is a **static** build (no server). `npm run generate` prerenders every
locale (`/`, `/fr/`, `/ar/`) into plain HTML under `.output/public`, which is what
Cloudflare Pages serves.

## Build settings (use these in the Cloudflare dashboard)

| Setting                  | Value              |
| ------------------------ | ------------------ |
| Framework preset         | None (or Nuxt)     |
| Build command            | `npm run generate` |
| Build output directory   | `.output/public`   |
| Node version             | `24` (from `.nvmrc`) |

If Cloudflare ignores `.nvmrc`, add an environment variable `NODE_VERSION = 24`.
Node 24 bundles npm 11, which matches the committed `package-lock.json`; older Node
(npm 10) fails `npm ci` on the platform-specific `@emnapi/*` native deps.

---

## Option A — Connect a Git repo (recommended; auto-deploys on push)

1. Put the project on GitHub:
   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Pick the repo, enter the build settings from the table above, **Save and Deploy**.
4. Every `git push` to `main` now rebuilds and redeploys automatically.

## Option B — Direct upload (no Git, deploy from your machine)

```bash
npm run generate
npx wrangler pages deploy .output/public --project-name=omar-portfolio
```
First run prompts `npx wrangler login` (opens the browser once). Re-run those two
lines any time you want to publish changes.

---

## Custom domain

Pages → your project → **Custom domains → Set up a domain** → enter e.g.
`omarbougma.com`. If the domain's DNS is on Cloudflare it's one click; otherwise
add the CNAME they show you. SSL is automatic and free.

## Contact form (Web3Forms)

The homepage contact form posts directly to [Web3Forms](https://web3forms.com)
from the browser (no backend; free tier covers 250 messages/month). Messages are
emailed to the address the access key was created for.

1. Go to web3forms.com, enter **contact@omarbougma.com**, and copy the access key
   they email you.
2. Cloudflare Pages → project → **Settings → Environment variables** → add
   `NUXT_PUBLIC_WEB3FORMS_KEY = <your key>` (Production and Preview).
3. Redeploy. The key is baked in at build time, so a rebuild is required after
   changing it. For local testing: `NUXT_PUBLIC_WEB3FORMS_KEY=<key> npm run dev`.

The key is public by design (it can only send to that one inbox). Spam is
filtered with a hidden honeypot field, no captcha. If the key is missing or the
request fails, the form tells the visitor to use WhatsApp or email instead.

## Local preview of the production build

```bash
npm run generate
npx serve .output/public
```

## ⚠️ Lockfile / npm version
Cloudflare's builder runs **npm 10** (even on Node 24). If your local npm is 11+,
`npm install` rewrites `package-lock.json` in a way npm 10's `npm ci` rejects
(`Missing @emnapi/core … from lock file`). After changing any dependency, resync
the lock with npm 10 before committing:

```bash
npx -y npm@10.9.2 install --package-lock-only
```

## Notes
- `public/_headers` sets long-cache for `/_nuxt/*` assets and basic security headers.
- `BRIEF.html` lives at the project root, **outside** `public/`, so it is never
  deployed with the site.
- The `[intlify] Detected HTML in '…'` lines during build are warnings, not errors —
  they're expected because some translations intentionally contain `<strong>`.
