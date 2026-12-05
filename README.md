# Phoenix — Portfolio

Personal portfolio of **Phoenix (Nyi Wint Htal)**, full-stack developer.
React 19 · TypeScript · Tailwind CSS v4 · Vite · React Router 7.

```
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build locally
npm run typecheck
npm run lint
```

Requires Node.js 20+.

---

## Where things live

| Path | What it is |
| --- | --- |
| `src/config/site.ts` | **Name, email, GitHub, LinkedIn, site URL.** Edit contact details here. |
| `src/content/projects.ts` | **Every project on the site.** Add / edit / remove / feature projects here. |
| `src/content/types.ts` | The `Project` type, with comments on every field. |
| `src/content/skills.ts` | Toolbox groups. Counts are computed from the projects' `stack` tags. |
| `src/content/journey.ts` | The development timeline on `/about`. |
| `src/content/now.ts` | The "Now building" card in the hero. |
| `public/projects/<slug>/` | Project screenshots (WebP). |
| `public/og.png` | Social sharing image (1200×630). |
| `src/styles/index.css` | Design tokens (dark + light), typography, motion. |
| `src/components/` | `layout/` (header, footer, menu, theme), `home/` (homepage sections), `project/` (cards, covers, artwork), `ui/` |
| `src/pages/` | One file per route. All but Home are lazy-loaded. |

## Contact details

Open `src/config/site.ts`:

```ts
contact: {
  email: 'nyiwinthtalnn@gmail.com',
  github: 'https://github.com/Nyi-Wint-Htal',
  linkedin: 'https://www.linkedin.com/in/nyi-wint-htal-a05a05196/',
},
```

Set any value to `''` and that channel disappears everywhere (header menu, footer, contact page) — the site never renders a placeholder link.

After deploying, set `url` in the same file (e.g. `'https://phoenix.vercel.app'`). That turns on canonical links and absolute Open Graph URLs.

## Adding a project

1. Open `src/content/projects.ts` and copy an existing object.
2. Give it a unique `slug` (used in `/projects/<slug>`), then fill in the fields. Only `overview` is required on the detail page — `problem`, `objectives`, `features`, `architecture`, `challenges`, `gallery`, `facts` and `note` are optional and their sections are hidden when empty.
3. **Featured?** Set `featured: true`. The homepage shows featured projects in `order`; the first four get the bento layout.
4. **Screenshots:** save them as WebP in `public/projects/<slug>/` and use

   ```ts
   cover: { kind: 'screenshot', image: { src: '/projects/<slug>/home.webp', alt: '…', width: 1600, height: 1000, device: 'desktop' } },
   gallery: [ /* more images, device: 'desktop' | 'mobile' */ ],
   ```

   No screenshots yet? Use `cover: { kind: 'art', motif: 'lattice' }` (motifs: `lattice`, `ledger`, `orbit`, `columns`, `signal`, `checklist`, `keys`, `stack`). The artwork is labelled "Illustration" so it's never mistaken for the real UI. A screenshot that fails to load falls back to artwork automatically.
5. **Tech tags:** add them to `stack`. They power the `/projects` filter and the Toolbox counts automatically.
6. **Live demo:** add `links.live` only once the URL works.

Removing a project is deleting its object. Nothing else references it except optional mentions in `journey.ts` / `now.ts`.

## Design notes

- **Identity:** monochrome + red (`#F04444`). Dark theme ("Night") is the default; the light theme ("Print") uses ink borders and hard offset shadows rather than inverted colours.
- **Type:** Archivo Variable (width axis 62–125 %) for everything display and body; JetBrains Mono for metadata. Both self-hosted via Fontsource — no external font requests.
- **Hero:** the `PHOENIX` wordmark reacts to the pointer by redistributing the font's width/weight axes letter by letter; the "O" is an ember. On phones and portrait tablets it recomposes into two stacked lines. Pointer effects are off on touch devices and under reduced motion.
- **Motion:** no animation library. IntersectionObserver reveals, CSS scroll-driven parallax where supported, native View Transitions for page changes and the circular theme switch. `prefers-reduced-motion` disables all of it and shows content immediately.
- **Theme:** Dark / Light / System, stored in `localStorage`, applied before first paint by an inline script in `index.html` (no flash).

## Deploying

The site is a static SPA (`dist/`), so any static host works. Client-side routes need a rewrite to `index.html`; configs for both recommended hosts are included.

**Vercel (recommended)** — `vercel.json` included.
1. Push this folder to a GitHub repository.
2. On vercel.com → *Add New Project* → import the repo. Vite is detected automatically (build `npm run build`, output `dist`).
3. Deploy, then put the production URL into `site.url` and redeploy.

**Netlify** — `netlify.toml` included. Import the repo; settings are picked up from the file.

**GitHub Pages** is possible but needs extra work for client-side routes (a `404.html` redirect trick, plus a `base` path if not using a custom domain), so Vercel or Netlify is simpler.

All three are free for a personal site.
