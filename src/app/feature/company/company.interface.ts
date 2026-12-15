import type { DefaultSeoPageOverride } from '@wawjs/vue-default';

/** The texts of the company in one language. */
export interface CompanyText {
	/** The home page title, usually `<what you do> | <name>`. */
	title: string;
	description: string;
	/** `og:locale`, for example `uk_UA`. */
	locale: string;
}

/** Schema.org data for the JSON-LD block of every page. */
export interface CompanyStructuredData {
	/** Schema.org type, for example `Organization` or `LocalBusiness`. */
	type: string;
	addressLocality: string;
	addressCountry: string;
	/** Profile URLs (social networks, directories). */
	sameAs: string[];
	/** Extra schema.org properties merged into the JSON-LD object. */
	custom?: Record<string, unknown>;
}

/** `src/data/company/company.json` after normalizing: every field is present. */
export interface CompanyProfile {
	name: string;
	/** `https://example.com`, without a trailing slash. */
	siteUrl: string;
	logo: string;
	/** Share image of the site and the landing picture. */
	image: string;
	email: string;
	phone: string;
	address: string;
	/** Texts by language code; a language without texts falls back to the default language. */
	localized: Record<string, CompanyText>;
	robots: string;
	twitterCard: string;
	/** Per route path, then per language: what that page changes from the defaults. */
	pageSeo: Record<string, Record<string, DefaultSeoPageOverride>>;
	structuredData: CompanyStructuredData;
}
