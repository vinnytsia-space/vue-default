import type { PageMetaData } from '@wawjs/vue-core';
import { buildRouteMeta, type DefaultSeoProfile } from '@wawjs/vue-default';
import { useTranslate } from '@wawjs/vue-translate';
import { computed, type ComputedRef } from 'vue';
import { companyProfile } from './company.data';
import type { CompanyProfile, CompanyText } from './company.interface';
import { companyText, toSeoProfile } from './company.utils';

export interface CompanyState {
	profile: CompanyProfile;
	/** The texts in the current language. */
	text: ComputedRef<CompanyText>;
	seo: ComputedRef<DefaultSeoProfile>;
	/** The page meta of a route in the current language; pass it as a getter to `usePageMeta`. */
	routeMeta: (path: string) => PageMetaData;
}

/** The company in the current language. Its texts change when the visitor switches the language. */
export function useCompany(): CompanyState {
	const { language, defaultLanguage } = useTranslate();
	const text = computed(() => companyText(companyProfile, language.value, defaultLanguage));
	const seo = computed(() => toSeoProfile(companyProfile, text.value, language.value));

	return {
		profile: companyProfile,
		text,
		seo,
		routeMeta: path => buildRouteMeta(seo.value, path),
	};
}
