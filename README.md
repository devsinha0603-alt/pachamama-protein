# Plant Protein Intelligence — India / 2026

A market intelligence platform for the Indian plant protein category. Strategic analysis of ten leading D2C brands — pricing, formulation, positioning, and whitespace — built as a fully static Next.js site deployable to GitHub Pages or Vercel.

Built for founders, directors, investors, FMCG operators, product managers, and nutrition entrepreneurs.

## What's inside

- Editorial homepage with KPI dashboard, strategic insights, positioning map, ingredient charts, whitespace opportunities, and a launch playbook
- Interactive brand explorer at `/brands` — search, filter, sort, click into individual brand profiles
- Ten dedicated brand profile pages at `/brands/[slug]` — full ingredient panel, certifications, claims, strengths, weaknesses
- Light + dark mode (system-preference aware, persisted)
- Mobile-first responsive design
- Full strategic report (DOCX) and source datasets (CSV) downloadable from the site
- Zero backend, zero database, zero API dependencies — pure static export

## Stack

- **Next.js 14** with the App Router and static export (`output: 'export'`)
- **TypeScript**
- **Tailwind CSS** with custom design tokens
- **Recharts** for data visualization
- Static JSON data files generated from the source CSVs

## Run locally

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build a static export

```bash
npm run build
```

The site is exported to `./out/` as a fully static bundle — HTML, CSS, JS, JSON, and downloadable assets — ready to deploy anywhere.

## Deploy to GitHub Pages

1. **Push the repository to GitHub** (any name; the workflow auto-detects it).

2. **Enable Pages**: in your repository, go to **Settings → Pages → Source** and choose **GitHub Actions**.

3. **Push to `main`** (or trigger the workflow manually from the Actions tab). The included workflow (`.github/workflows/deploy.yml`) will:
   - Install dependencies
   - Build the site with the correct base path (`/<your-repo-name>`)
   - Publish to GitHub Pages

4. Your site will be live at `https://<your-username>.github.io/<your-repo-name>/`.

### Custom domain (optional)

If you want to use a custom domain like `protein.example.com`:

1. Add a `CNAME` file containing the domain to the `public/` folder.
2. In **Settings → Pages**, set your custom domain and let GitHub configure DNS.
3. Remove `NEXT_PUBLIC_BASE_PATH` from the workflow's build step (or set it to an empty string) — base paths are only needed for project subpaths.

## Deploy to Vercel

The fastest path — no configuration needed.

1. Push the repository to GitHub.
2. Import the repository in [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js and deploys. No environment variables needed for the default root path.

The static export config in `next.config.js` works on Vercel without modification.

## Updating the data

The site reads from two JSON files: `public/data/brands.json` and `public/data/metrics.json`. To regenerate them from the source CSVs:

1. Replace the CSVs in `public/downloads/` with updated versions.
2. Run the data processing script (Python 3 required):

   ```bash
   python3 process_data.py
   ```

   *(The script is shipped at the repo root if included; otherwise you can edit the JSON directly.)*

3. Rebuild: `npm run build`.

## Project structure

```
├── public/
│   ├── data/                  ← JSON consumed by the app
│   │   ├── brands.json
│   │   └── metrics.json
│   ├── downloads/             ← Downloadable artefacts
│   │   ├── dataset1.csv
│   │   ├── dataset2.csv
│   │   └── report.docx
│   └── .nojekyll              ← Prevents GH Pages from running Jekyll
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx                ← Homepage
│   │   ├── globals.css
│   │   └── brands/
│   │       ├── page.tsx            ← Brand comparison explorer
│   │       └── [slug]/page.tsx     ← Individual brand profile
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   ├── PositioningMap.tsx
│   │   ├── IngredientCharts.tsx
│   │   └── BrandsExplorer.tsx
│   └── lib/
│       ├── data.ts                 ← Data loader + static content
│       └── types.ts
├── .github/workflows/deploy.yml    ← GitHub Pages CI
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.js
└── package.json
```

## Design notes

The aesthetic is intentionally editorial — closer to a financial intelligence publication than a consumer dashboard. Key choices:

- **Typography**: Fraunces (display serif, variable optical sizing) + Geist (body sans) + Geist Mono (numerical data). Sourced from Google Fonts.
- **Palette**: Warm canvas (`#F6F2EA`) + ink (`#1A1815`) + a single clay accent (`#B5503C`), with sage and gold as supporting tones. Dark mode flips to deep charcoal with warm cream text.
- **Grain overlay**: A subtle SVG noise texture sits over the entire surface for paper-like depth.
- **Numerals**: Tabular monospace for every numeric value so columns align like a financial table.

## License

This project is for strategic research and educational use. The underlying market data is sourced from publicly available brand websites and packaging panels; brand names and trademarks belong to their respective owners.

---

Built as a companion artefact to the *Indian Plant Protein Market — Strategic Intelligence* report (June 2026).
