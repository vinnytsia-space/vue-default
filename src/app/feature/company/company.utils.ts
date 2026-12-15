import type { DefaultSeoProfile, OrganizationInfo } from '@wawjs/vue-default';
import type { RawCompany } from './company.data';
import type { CompanyProfile, CompanyText } from './company.interface';

const _text = (value: unknown, fallback = ''): string =>
	typeof value === 'string' && value.trim() ? value.trim() : fallback;

/** Fills every missing field of company.json, so the rest of the app never checks for gaps. */
export function normalizeCompany(raw: RawCompany): CompanyProfile {
	const name = _text(raw.name, 'Company');
	const localized: Record<string, CompanyText> = {};

	for (const [code, text] of Object.entries(raw.localized ?? {})) {
		localized[code] = {
			title: _text(text?.title, name),
			description: _text(text?.description),
			locale: _text(text?.locale, 'en_US'),
		};
	}

	return {
		name,
		siteUrl: _text(raw.siteUrl, 'https://example.com').replace(/\/$/, ''),
		logo: _text(raw.logo, '/logo.png'),
		image: _text(raw.image, _text(raw.logo, '/logo.png')),
		email: _text(raw.email),
		phone: _text(raw.phone),
		address: _text(raw.address),
		localized,
		robots: _text(raw.defaultSeo?.robots, 'index, follow'),
		twitterCard: _text(raw.defaultSeo?.twitterCard, 'summary_large_image'),
		pageSeo: raw.pageSeo ?? {},
		structuredData: {
			type: _text(raw.structuredData?.type, 'Organization'),
			addressLocality: _text(raw.structuredData?.addressLocality),
			addressCountry: _text(raw.structuredData?.addressCountry),
			sameAs: (raw.structuredData?.sameAs ?? []).filter(
				(url): url is string => typeof url === 'string' && !!url.trim(),
			),
			custom: raw.structuredData?.custom,
		},
	};
}

/** The company texts in `language`, or in `fallback` (the default language) when it has none. */
export function companyText(
	profile: CompanyProfile,
	language: string,
	fallback: string,
): CompanyText {
	return (
		profile.localized[language] ??
		profile.localized[fallback] ??
		Object.values(profile.localized)[0] ?? {
			title: profile.name,
			description: '',
			locale: 'en_US',
		}
	);
}

/** The input of `buildRouteMeta` from `@wawjs/vue-default` in one language. */
export function toSeoProfile(
	profile: CompanyProfile,
	text: CompanyText,
	language: string,
): DefaultSeoProfile {
	return {
		name: profile.name,
		siteUrl: profile.siteUrl,
		defaultSeo: {
			title: text.title,
			description: text.description,
			image: profile.image,
			robots: profile.robots,
		},
		pageSeo: Object.fromEntries(
			Object.entries(profile.pageSeo).map(([path, byLanguage]) => [
				path,
				byLanguage[language],
			]),
		),
	};
}

/** The input of `buildOrganizationJsonLd` from `@wawjs/vue-default`. */
export function toOrganizationInfo(profile: CompanyProfile, text: CompanyText): OrganizationInfo {
	return {
		type: profile.structuredData.type,
		name: profile.name,
		siteUrl: profile.siteUrl,
		description: text.description,
		image: profile.image,
		logo: profile.logo,
		email: profile.email,
		phone: profile.phone,
		address: profile.address,
		addressLocality: profile.structuredData.addressLocality,
		addressCountry: profile.structuredData.addressCountry,
		sameAs: profile.structuredData.sameAs,
		custom: profile.structuredData.custom,
	};
}
