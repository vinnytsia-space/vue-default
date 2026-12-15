import type { Language } from '@wawjs/vue-translate';

/**
 * Public settings of the site; everything here ships in the bundle, so nothing secret belongs here. Org branches
 * override this file to change the default language (see documentation/org-override-branches.md).
 */
export const environment: {
	production: boolean;
	/** The language of the pre-rendered HTML and of visitors who never chose one. */
	defaultLanguage: string;
	languages: Language[];
} = {
	production: true,
	defaultLanguage: 'ua',
	languages: [
		{
			code: 'ua',
			name: 'Ukrainian',
			nativeName: 'Українська',
			htmlLang: 'uk',
			flag: '/flags/ukraine.svg',
		},
		{
			code: 'en',
			name: 'English',
			nativeName: 'English',
			htmlLang: 'en',
			flag: '/flags/united-kingdom.svg',
		},
	],
};
