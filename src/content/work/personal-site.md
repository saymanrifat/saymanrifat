---
title: "This website"
summary: "A static Astro portfolio with Markdown collections, responsive images, and automated metadata checks."
stack: ["Web", "Astro", "TypeScript"]
kind: "Personal project"
note: "astro-migration"
order: 6
---

## Keeping the writing portable

The previous SvelteKit site stored the essays inside a TypeScript file. Each piece now lives in Markdown. Astro uses the filename for the route and the frontmatter for the writing archive, feed, and metadata.

## A problem the build caught

Static file output initially included .html in canonical links. The hosting configuration serves clean paths. A post-build script now compares the URLs in the generated pages with the sitemap and checks articles against RSS.

## Keeping the page usable

The main content is generated as HTML. Theme selection, local time, and filtering are small browser enhancements. With JavaScript disabled, visitors can still follow every project and read every article.
