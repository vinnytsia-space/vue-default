<script setup lang="ts">
import { usePageMeta } from '@wawjs/vue-core';
import { useTranslate } from '@wawjs/vue-translate';

const { t } = useTranslate();

// Not indexed, so it has no canonical link and stays out of the sitemap.
usePageMeta(() => ({ title: t('Page not found'), robots: 'noindex, nofollow' }));
</script>

<!-- Every unknown path, and 404.html. -->
<template>
	<section class="mx-auto flex min-h-[60dvh] max-w-(--container) items-center px-4 py-16 sm:px-6">
		<div class="max-w-xl">
			<p class="m-0 text-sm font-semibold tracking-[0.2em] text-(--c-text-muted) uppercase">
				404
			</p>
			<h1
				class="mt-3 mb-0 text-3xl font-semibold tracking-[-0.03em] text-(--c-text-strong) sm:text-4xl"
			>
				{{ t('Page not found') }}
			</h1>
			<p class="mt-4 mb-0 text-base leading-7 text-(--c-text)">
				{{ t('This page does not exist or has been moved.') }}
			</p>
			<RouterLink
				to="/"
				class="theme-interactive theme-focus mt-8 inline-flex min-h-12 items-center rounded-full bg-(--c-primary) px-5 py-3 text-sm font-semibold text-(--c-on-primary) no-underline"
			>
				{{ t('Back to home page') }}
			</RouterLink>
		</div>
	</section>
</template>
