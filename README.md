# tessera-simulations.github.io

Public website for the Tessera project, built with [Astro](https://astro.build) and deployed to
GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Editing

- Pages are in `src/pages/`: Markdown (`faq.md`, `emulators.md`), MDX where a page uses the
  `<Figure>` component (`about.mdx`, `simulations.mdx`), or `.astro` for templated pages.
- Maths is written `$$...$$`, inline within a sentence or display on lines of its own, and
  rendered with KaTeX at build time.
- News items are Markdown files in `src/content/news/`, named `YYYY-MM-DD-slug.md`; the date and
  URL (`/news/YYYY/MM/slug/`) come from the name.
- People, publications and the navigation are YAML files in `src/data/`; site-wide settings
  (tagline, contact email) are in `src/site.ts`.
- Static files are served from `public/`, so `public/assets/x` is at `/assets/x`. Figures live in
  `public/assets/img/figures/`; keep them under ~1 MB each (webp, 1600 px wide).

## Local preview

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Run catalogue

The run table lives on the Durham data archive (https://virgo.dur.ac.uk/tessera/,
from the private `public-data-frontend` repo); the Data link in the menu goes there, and
`src/pages/data.astro` forwards old `/data/?row=N` links. This repo still hosts its data, which the
archive page reads cross-site: `public/assets/data/catalogue.json` (one row per point of the sequence) and
`public/assets/data/layers.json` (per-run galaxy layers). Both are generated on COSMA by
`tools/export_catalogue.py`, which joins the suite file, the regions ledger,
`regions.json`, the files present in each zoom run directory and the Durham
archive's copy log. To refresh, run this on a cosma7 login node that mounts
`/mnt/dc-love2` (login7a does):

```bash
cd /cosma7/data/dp004/dc-love2/codes/tessera
curl -fsSL https://raw.githubusercontent.com/tessera-simulations/tessera-simulations.github.io/main/tools/export_catalogue.py \
  -o scripts/export_catalogue_site.py     # the current exporter from this repo
SITE=/cosma7/data/dp004/dc-love2/data/tessera/v0tessera/site
python3 scripts/export_catalogue_site.py \
  --suite data/v0tessera.hdf5 --regions data/v0tessera_regions.hdf5 \
  --catalogue /cosma7/data/dp004/dc-love2/data/tessera/v0tessera/regions.json \
  --mapping configs/v0tessera_subgrid_mapping.yaml \
  --zooms /snap7/scratch/dp004/dc-love2/tessera/v0tessera/zooms \
  --archive /mnt/dc-love2/data/tessera/v0tessera \
  --environment /cosma7/data/dp004/dc-love2/data/tessera/v0tessera/catalogue/environment_v0tessera.hdf5 \
  --out $SITE/catalogue.json --layers-out $SITE/layers.json --overdensity-out $SITE/overdensity.json
```

then copy the three files here and publish:

```bash
SITE=/cosma7/data/dp004/dc-love2/data/tessera/v0tessera/site
scp cosma7:$SITE/catalogue.json cosma7:$SITE/layers.json cosma7:$SITE/overdensity.json public/assets/data/
git add public/assets/data && git commit -m "Update run catalogue" && git push
```

`--environment` also writes `$SITE/overdensity.json`, the parents' overdensity model drawn in the
archive's zoom pop-up. It comes from `catalogue/environment_v0tessera.hdf5`, which the tessera repo's
`scripts/parent/fit_environment.py` fits from the parents' quantile tables; rerun that when new parents
are added:

```bash
cd /cosma7/data/dp004/dc-love2/codes/tessera
~/cosma7/envs/jax/bin/python scripts/parent/fit_environment.py \
  --percentiles /cosma7/data/dp004/dc-love2/data/tessera/v0tessera/catalogue/percentiles \
  --compare 'data/emulators/flow_soap_free_slice_z*_silu.h5'
```

`--archive` fills the `archive_*` columns from `migration_logs/status.tsv`, which
say which runs the archive page offers for download.
Leave it out and those columns are empty, but the rest of the catalogue is unchanged.

Status is inferred purely from what exists on disk, so re-running is always safe.
Adding a column means appending to the `columns` list in the exporter and the
matching value in `row`; the archive page reads the column list from the JSON.
