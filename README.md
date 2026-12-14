# Montauk

[Read the handbook](https://sppamlite.github.io/montauk/) for step-by-step guides to Linux server setup, local development, deployment, and recovery.

| Task | Guide |
| --- | --- |
| Set up a server | [Install Debian, Cockpit, and Podman](https://sppamlite.github.io/montauk/server/setup/) |
| Prepare a workstation | [Manage secrets with Fort](https://sppamlite.github.io/montauk/workstation/secrets/) |
| Deploy a new app or update one | [Deploy with Fort](https://sppamlite.github.io/montauk/deploy/app/) |
| Reinstall the operating system | [Before a disk wipe](https://sppamlite.github.io/montauk/recovery/checklist/) |

## Run locally

Montauk uses [Astro Starlight](https://starlight.astro.build/), Node.js 26, and npm. From the repository root, run:

```sh
npm ci
npm run dev -- --background
```

Open the address that Astro prints. To stop the server, run `npm run astro -- dev stop`.

## Write a guide

1. Add a Markdown file under `src/content/docs/`. Set `title` and `description` at the top of the file.
2. Add the page to the sidebar in [astro.config.mjs](astro.config.mjs).
3. Use relative links with a trailing slash between guides. For example, use `../backup/` for a sibling page.
4. Run `npm run build` before you publish.

Use plain English and one task per page. Name the machine before each command. Give the expected result and explain when to stop.

Keep private addresses and credentials out of this public repository. Keep app-specific paths, ports, and secret names in the app README. From other repositories, link to the published guide rather than the Markdown file.

## Publish a change

Each push to the default branch starts [Publish Montauk](https://github.com/SppamLite/montauk/actions/workflows/pages.yml). The [workflow](.github/workflows/pages.yml) builds the site and search index, then publishes `dist/` to GitHub Pages. After deployment, open the changed guide on the live site.

To preview the site under the same `/montauk/` path, run:

```sh
SITE_URL=https://sppamlite.github.io/montauk/ npm run build
SITE_URL=https://sppamlite.github.io/montauk/ npm run preview
```

Open `/montauk/` at the local address that Astro prints. Without `SITE_URL`, Astro builds for `/` and skips the sitemap.
