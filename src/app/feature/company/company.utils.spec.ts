import { describe, expect, it } from 'vitest';
import { companyText, normalizeCompany, toSeoProfile } from './company.utils';

describe('company', () => {
	const profile = normalizeCompany({
		name: ' Acme ',
		siteUrl: 'https://acme.test/',
		localized: {
			ua: { title: 'Акме', description: 'Опис.', locale: 'uk_UA' },
			en: { description: 'About.' },
		},
		pageSeo: { '/about': { en: { title: 'About' } } },
	});

	it('fills missing fields', () => {
		expect(profile).toMatchObject({
			name: 'Acme',
			siteUrl: 'https://acme.test',
			logo: '/logo.png',
			image: '/logo.png',
			robots: 'index, follow',
			structuredData: { type: 'Organization', sameAs: [] },
		});
		expect(profile.localized['en']).toEqual({
			title: 'Acme',
			description: 'About.',
			locale: 'en_US',
		});
	});

	it('falls back to the default language', () => {
		expect(companyText(profile, 'de', 'ua').title).toBe('Акме');
		expect(companyText(profile, 'en', 'ua').description).toBe('About.');
	});

	it('picks the page overrides of one language', () => {
		const seo = toSeoProfile(profile, companyText(profile, 'en', 'ua'), 'en');

		expect(seo.pageSeo['/about']).toEqual({ title: 'About' });
		expect(seo.defaultSeo.description).toBe('About.');
	});
});
