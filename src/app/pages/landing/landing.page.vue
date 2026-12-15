<script setup lang="ts">
import { usePageMeta } from '@wawjs/vue-core';
import { useTranslate } from '@wawjs/vue-translate';
import { useCompany } from '../../feature/company/company.store';

const { t } = useTranslate();
const { profile, text, routeMeta } = useCompany();

// The home title is the full company title (it already names the company), so it has no suffix.
usePageMeta(() => ({ ...routeMeta('/'), title: text.value.title, titleSuffix: '' }));
</script>

<!-- The home page: who the company is and what it does. -->
<template>
	<div class="mx-auto max-w-(--container) px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
		<section
			aria-labelledby="landing-title"
			class="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16"
		>
			<div class="min-w-0 py-4 lg:py-10">
				<p class="mt-0 mb-5 flex items-center gap-3 text-sm font-medium text-(--c-text)">
					<span class="h-px w-8 bg-(--c-text-strong)" aria-hidden="true"></span>
					<span>{{ t('Digital solutions for your business') }}</span>
				</p>
				<h1
					id="landing-title"
					class="m-0 max-w-[12ch] text-5xl leading-[1.08] font-semibold tracking-[-0.04em] text-(--c-text-strong) sm:text-6xl lg:text-7xl"
				>
					{{ profile.name }}
				</h1>
				<p class="mt-6 mb-0 max-w-xl text-base leading-8 text-(--c-text) sm:text-lg">
					{{ text.description }}
				</p>
				<a
					href="#company-profile"
					class="theme-focus mt-8 inline-flex min-h-12 items-center gap-5 rounded-(--radius-btn) bg-(--c-primary) px-6 py-3 text-sm font-semibold text-(--c-on-primary) no-underline transition-colors hover:bg-(--c-primary-hover)"
				>
					<span>{{ t('About company') }}</span>
					<span aria-hidden="true">↗</span>
				</a>
			</div>
			<figure
				class="m-0 min-w-0 overflow-hidden rounded-(--radius-card) bg-(--c-bg-secondary)"
			>
				<img
					:src="profile.image"
					:alt="t('Illustrative sunlit studio with a shared oak worktable')"
					width="1536"
					height="1024"
					sizes="(min-width: 1024px) 50vw, 100vw"
					fetchpriority="high"
					class="aspect-[4/3] w-full object-cover lg:aspect-square"
				/>
				<figcaption
					class="flex items-center justify-between gap-4 border-x border-b border-(--c-border) px-5 py-4 text-xs text-(--c-text)"
				>
					<span>{{ profile.name }}</span>
					<span>{{ t('Illustrative image') }}</span>
				</figcaption>
			</figure>
		</section>
		<section
			id="company-profile"
			aria-labelledby="company-title"
			class="mt-12 grid scroll-mt-8 gap-6 border-t border-(--c-border) py-8 sm:mt-16 sm:grid-cols-[1fr_2fr]"
		>
			<h2 id="company-title" class="m-0 text-sm font-semibold text-(--c-text-strong)">
				{{ t('Company profile') }}
			</h2>
			<div class="max-w-2xl">
				<p class="m-0 text-2xl font-semibold tracking-tight text-(--c-text-strong)">
					{{ profile.name }}
				</p>
				<p class="mt-3 mb-0 text-base leading-8 text-(--c-text)">
					{{ text.description }}
				</p>
			</div>
		</section>
	</div>
</template>
