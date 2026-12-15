// @vitest-environment node
import { renderSSRHead } from '@unhead/vue/server';
import { renderToString } from 'vue/server-renderer';
import { createApp } from './main';

/** Renders a path the way vite-ssg does at build time. */
async function render(path: string) {
	const { app, router, head } = await createApp(path);

	await router.push(path);
	await router.isReady();

	const html = await renderToString(app);
	const { headTags, htmlAttrs } = await renderSSRHead(head!);

	return { html, headTags, htmlAttrs };
}

describe('pre-render', () => {
	it('renders the landing page in Ukrainian with its meta, JSON-LD and one h1', async () => {
		const { html, headTags, htmlAttrs } = await render('/');

		expect(htmlAttrs).toContain('lang="uk"');
		expect(headTags).toContain(
			'<title>Розробка вебзастосунків і мобільних застосунків | Web Art Work</title>',
		);
		expect(headTags).toContain('<link rel="canonical" href="https://vue.webart.work">');
		expect(headTags).toContain('<meta property="og:locale" content="uk_UA">');
		expect(headTags).toContain('"@type":"Organization"');
		expect(html.match(/<h1/g)).toHaveLength(1);
		expect(html).toContain('Цифрові рішення для вашого бізнесу');
		expect(html).toContain('<header');
		expect(html).toContain('<footer');
	});

	it('renders unknown paths as the not-found page without a canonical link', async () => {
		const { html, headTags } = await render('/missing/page');

		expect(headTags).toContain('<title>Сторінку не знайдено | Web Art Work</title>');
		expect(headTags).toContain('<meta name="robots" content="noindex, nofollow">');
		expect(headTags).not.toContain('rel="canonical"');
		expect(html.match(/<h1/g)).toHaveLength(1);
	});
});
