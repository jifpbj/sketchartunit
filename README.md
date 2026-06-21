# SAU — Sketch Art Unit

Portfolio site for [SAU Design](https://saudesign.com), a studio specializing in illustrated Key Art for film and television advertising.

Built as a dark, mobile-responsive static site deployed on Cloudflare Pages.

---

## Pages

| Route | Description |
|---|---|
| `/` | Home — background video sizzle reel, tagline, client testimonials |
| `/key-art/` | Gallery — finished key art |
| `/sketch-art/` | Gallery — sketch concepts |
| `/ai-art/` | Gallery — AI-generated compositions |
| `/about/` | About — services and contact |

---

## Adding & Removing Images

Drop image files (`.jpg`, `.jpeg`, `.png`) into the relevant directory:

- `key-art/` — finished key art
- `sketch-art/` — sketch work
- `ai-art/` — AI art

Then run `npm run build` locally and commit, or just push — Cloudflare Pages runs the build automatically on every deploy.

## Adding & Removing Sizzle Reel Videos

Drop video files (`.mp4`, `.mov`, `.webm`) into the `sizzle/` directory. They are picked up automatically on the next build and loop in random order on the home page hero. No code changes needed.

---

## Local Development

```bash
npm install
npm run build   # generates data/*.json manifests
npx serve .     # serve at http://localhost:3000
```

---

## Deployment (Cloudflare Pages)

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Deploy command | `echo "deploy"` |
| Output / Path | `/` |
| Node version | `18` (env var `NODE_VERSION=18`) |

The build script scans `key-art/`, `sketch-art/`, `ai-art/`, and `sizzle/` and writes JSON manifests to `data/`. The gallery and video player read these manifests at runtime — no hardcoded file lists anywhere.

---

## Tech

- Vanilla HTML / CSS / JS — no framework, no bundler
- Node.js build script using [`image-size`](https://github.com/image-size/image-size)
- Cloudflare Pages (static hosting + CDN)
