import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { defaultSsgOptions } from '@wawjs/vue-default/ssg';
import { defineConfig } from 'vite';
import company from './src/data/company/company.json' with { type: 'json' };
import { environment } from './src/environments/environment.prod.ts';

const language = environment.defaultLanguage;
const text = (company.localized as Record<string, { description?: string } | undefined>)[language];

export default defineConfig(({ mode }) => ({
	plugins: [
		// Absolute URLs such as /logo.png are public files (publicDir), never module imports.
		vue({ template: { transformAssetUrls: { includeAbsolute: false } } }),
		tailwindcss(),
	],
	// App ITKP keeps public files in src/assets (section 3); they are copied to the site root.
	publicDir: 'src/assets',
	resolve: {
		// Production builds use environment.prod.ts, like Angular's fileReplacements.
		alias:
			mode === 'production'
				? [{ find: /^(.*\/environments\/environment)$/, replacement: '$1.prod' }]
				: [],
	},
	ssr: {
		// vue-prime ships ESM without "type": "module"; bundling it lets Node load the server build.
		noExternal: [/^@wawjs\/(vue-prime|css-prime)/],
	},
	// vite-ssg pre-renders every route, 404.html, sitemap.xml, robots.txt and llms.txt in the default language.
	ssgOptions: defaultSsgOptions({
		url: company.siteUrl,
		name: company.name,
		description: text?.description ?? '',
		language,
		htmlLang: environment.languages.find(item => item.code === language)?.htmlLang ?? language,
	}),
}));
