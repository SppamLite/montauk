# Montauk

Montauk is a personal engineering handbook built with [Astro Starlight](https://starlight.astro.build/). It covers Linux server setup, local development, deployment, and recovery.

## Run locally

Use Node.js 26 and npm. From the repository root, run:

```sh
npm ci
npm run dev -- --background
```

Open the address that Astro prints. To stop the server, run `npm run astro -- dev stop`.

## Write a guide

1. Add a Markdown file under `src/content/docs/`. Use `title` and `description` in the frontmatter.
2. Add the page to the sidebar in `astro.config.mjs`.
3. Link to other guides with relative URLs and a trailing slash. For example, use `../backup/` between sibling guides.
4. Run `npm run build`. Review the generated page and search results with `npm run preview`.

Use plain English and one task per page. Name the machine before each command. Give the expected result and explain when to stop. Keep private addresses, credentials, and app-specific instructions out of Montauk.

## Build for a public host

Set `SITE_URL` to the final public address at build time. Include the repository path for a project site. For example:

```sh
SITE_URL=https://example.org/montauk/ npm run build
```

Publish the contents of `dist/` on a static host. For a site at the domain root, use `SITE_URL=https://example.org/` instead. Without `SITE_URL`, Astro builds for `/` and skips the sitemap.

Keep the site available independently of the server that these guides help you restore.
