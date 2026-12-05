# redteamsteve.com

Source for [redteamsteve.com](https://redteamsteve.com): AI red teaming labs, research and toolkit.
Built with [Astro](https://astro.build), hosted on Cloudflare Pages. Every push to `main` deploys.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321 (drafts are visible here)
npm run build      # production build into dist/ (drafts are left out)
```

## Edit your details

Everything personal (bio, email, links, résumé, headshot, certifications) lives in
[`src/site.config.ts`](src/site.config.ts). Put `resume.pdf` and `headshot.jpg` in `public/`.

## Add content

| What | Where | Start from |
| --- | --- | --- |
| Lab write-up | `src/content/labs/<slug>.mdx` | `example-indirect-prompt-injection.mdx` |
| Research post | `src/content/posts/<slug>.md` | `example-post.md` |
| Toolkit download | `src/content/toolkit/<slug>.md` + the file in `public/downloads/` | `example-report-template.md` |

The file name becomes the URL (`src/content/labs/rag-injection.mdx` → `/labs/rag-injection/`).
Anything with `draft: true` shows in `npm run dev` but not on the live site.

**Publishing a lab:** record the video → push the lab to `redteamsteve-labs` → copy the lab template,
set `youtube:` to the video ID and `repo:` to the lab folder → write it up → set `draft: false` → push.
Then link the write-up and repo in the YouTube description.

## Security

- `public/_headers`: strict Content-Security-Policy (no inline scripts or styles), HSTS and other headers.
  If you add a third-party embed, add its domain to the CSP or it will be blocked.
- `public/.well-known/security.txt`: update `Expires` before it lapses (yearly).
- Fonts are self-hosted, and YouTube loads only when a visitor presses play (via youtube-nocookie.com).

## Cloudflare hosting

Hosted as a Cloudflare Worker serving static assets (config: [`wrangler.jsonc`](wrangler.jsonc)),
built by Workers Builds on every push to `main`. `_headers` in `public/` is applied to every response.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Build variable | `NODE_VERSION` = `22` |
