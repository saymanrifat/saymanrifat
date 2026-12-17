---
title: "Moving this site from SvelteKit to Astro"
date: "2026-12-17"
excerpt: "How a clean build and a perfect Lighthouse SEO score missed a canonical URL mismatch."
tags: ["engineering","web"]
---

The old site already generated static HTML. The biggest change in moving to Astro was how I work with the content. Six essays used to share one TypeScript file with my profile and projects. A small parser turned double asterisks into headings.

Now each note has a Markdown file. The filename determines the address. A collection checks the title, date, excerpt, and tags before the build can finish.

## The URL that looked right

Take the page you get at `/about`. The build writes `about.html`, and the host serves it at the shorter address. During the migration, the template used the generated file path for the canonical link. The sitemap used the shorter address.

The page looked fine. Lighthouse gave the homepage a perfect SEO score. A separate browser check that compared each canonical with the sitemap caught the mismatch.

## Turning a one-time check into a habit

The build now walks the generated HTML files. For each page, it computes the public address, checks for a matching sitemap entry, and compares that address with the canonical and social sharing URL. It also checks that each note appears in the RSS feed.

That last check matters to me. Someone who subscribes should get the same writing as someone who visits the archive. Both views come from the same collection, so I can test that promise every time I publish.

[More about this site](/work/personal-site)
