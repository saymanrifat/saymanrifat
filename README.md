# Sayman Rifat

Static personal site built with Astro, TypeScript and Markdown. Use Node 24 LTS or newer and npm.

## Development

- `npm ci` installs the locked dependencies.
- `npm run dev` starts the development server.
- `npm run check` checks types and templates.
- `npm run build` generates the static site in `dist/`.
- `npm run preview` serves the production build locally.

## Editing

Edit profile details, navigation, projects, skills, experience and current activities in `src/lib/config.ts`. Edit individual page introductions in `src/pages/`. The shared layout generates metadata, theme controls and navigation.

To publish a note, add a Markdown file under `src/content/writing/`. Its filename becomes the permanent URL under `/writing/`. Copy an existing file's frontmatter and supply a title, excerpt, date (YYYY-MM-DD) and tags. Add an optional `updated` date after substantive revisions. Start body headings at level two. All entries publish on build and appear in the archive, sitemap and RSS feed.

Run `npm run assets` after modifying the icon or social card generator. Check the generated card visually because text rendering uses local system fonts. Astro optimizes the portrait at build time.

## Hosting

Vercel builds with `npm run build` and serves `dist/`. Keep www.saymanrifat.com as the primary domain and redirect the apex to it. Vercel handles extensionless URLs and removes trailing slashes. Astro preview only serves the canonical paths. When adding a standalone page, include it in the sitemap endpoint.

After deployment verify the domain redirect, slash normalization, missing page status, `/sitemap.xml`, `/robots.txt` and `/rss.xml`. Check indexing in Search Console after recrawling.

## Portfolio

Work entries live in `src/content/work/`. Each entry links to a writing slug in its `note` field. Choose unique filenames across both collections because they share the social image directory. Keep descriptions based on local material. The three cover illustrations are inline SVG in `src/components/Work.astro`.
