// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// A project site can live below a path such as /montauk/.
const url = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined;

export default defineConfig({
	site: url?.origin,
	base: url?.pathname ?? '/',
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: 'Montauk',
			favicon: '/favicon.svg',
			customCss: ['./src/handbook.css'],
			sidebar: [
				{ label: 'Handbook', slug: '' },
				{
					label: 'Server setup',
					items: [
						{ label: 'Start with a fresh server', slug: 'server/setup' },
						{ label: 'Install Fort', slug: 'server/fort' },
					],
				},
				{
					label: 'Workstation',
					items: [
						{ label: 'Manage secrets', slug: 'workstation/secrets' },
						{ label: 'Run an app locally', slug: 'workstation/local' },
					],
				},
				{
					label: 'Deployment',
					items: [
						{ label: 'Deploy or update', slug: 'deploy/app' },
						{ label: 'Open a private app', slug: 'deploy/tunnel' },
						{ label: 'Troubleshoot a container', slug: 'deploy/diagnose' },
					],
				},
				{
					label: 'Recovery',
					items: [
						{ label: 'Before a disk wipe', slug: 'recovery/checklist' },
						{ label: 'Back up SQLite', slug: 'recovery/backup' },
						{ label: 'Restore an app', slug: 'recovery/restore' },
					],
				},
			],
		}),
	],
});
