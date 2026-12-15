import { existsSync } from 'node:fs';
import { defineConfig } from 'vitest/config';

// The package project exists only in the source repository: update-orgs.yml removes projects/ from the org
// copies, so their tests run the app project alone.
const withPackage = existsSync('projects/vue-default');

export default defineConfig({
	test: {
		projects: [
			{
				extends: './vite.config.ts',
				test: {
					name: 'app',
					environment: 'jsdom',
					globals: true,
					include: ['src/**/*.spec.ts'],
					// vite-ssg reads import.meta.env, which only modules Vitest transforms have.
					server: { deps: { inline: ['vite-ssg', /@wawjs\/(vue-prime|css-prime)/] } },
				},
			},
			...(withPackage
				? [
						{
							test: {
								name: 'vue-default',
								environment: 'node',
								include: ['projects/vue-default/src/**/*.spec.ts'],
							},
						},
					]
				: []),
		],
	},
});
