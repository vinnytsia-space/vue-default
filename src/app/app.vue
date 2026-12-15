<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { provideMetaDefaults, releaseStartup, useThemeMode } from '@wawjs/vue-core';
import { buildOrganizationJsonLd, buildSeoTitleSuffix } from '@wawjs/vue-default';
import { htmlLangOf, useTranslate } from '@wawjs/vue-translate';
import { computed, onMounted, watch } from 'vue';
import { useCompany } from './feature/company/company.store';
import { toOrganizationInfo } from './feature/company/company.utils';
import FooterLayout from './layouts/footer/footer.layout.vue';
import TopbarLayout from './layouts/topbar/topbar.layout.vue';
import SiteHead from './shared/site-head/site-head.vue';

const { ready, language, languages } = useTranslate();
const { profile, text } = useCompany();
const { mode } = useThemeMode();

provideMetaDefaults(() => ({
	siteUrl: profile.siteUrl,
	titleSuffix: buildSeoTitleSuffix(profile),
	description: text.value.description,
	image: profile.image,
	robots: profile.robots,
	twitterCard: profile.twitterCard,
}));

// The viewport is set here, not in index.html: the server head of @unhead/vue replaces the template's with its
// default. <html lang> follows the language, on the server and after a switch.
useHead({
	htmlAttrs: { lang: computed(() => htmlLangOf(languages, language.value)) },
	meta: [
		{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
	],
});

const jsonLd = computed(() => buildOrganizationJsonLd(toOrganizationInfo(profile, text.value)));

// Hides the startup screen once the saved language is applied, so the text never changes in view.
watch(ready, isReady => {
	if (isReady) releaseStartup();
});

// The browser chrome follows the active mode (not the OS), using the page background.
onMounted(() => {
	watch(
		mode,
		() => {
			const color = getComputedStyle(document.documentElement)
				.getPropertyValue('--c-bg-primary')
				.trim();
			const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

			if (color && meta) meta.content = color;
		},
		{ immediate: true, flush: 'post' },
	);
});
</script>

<!-- The root of every route: site head, top bar, page and footer. -->
<template>
	<SiteHead :name="profile.name" :locale="text.locale" :json-ld="jsonLd" />
	<div class="flex min-h-dvh flex-col">
		<TopbarLayout />
		<main class="flex-1">
			<RouterView />
		</main>
		<FooterLayout />
	</div>
</template>
