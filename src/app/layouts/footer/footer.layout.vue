<script setup lang="ts">
import { useHydrated } from '@wawjs/vue-core';
import { useTranslate } from '@wawjs/vue-translate';
import { computed } from 'vue';
import { useCompany } from '../../feature/company/company.store';

const pageLinks = [{ label: 'Home', path: '/' }];

const { t } = useTranslate();
const { profile, text } = useCompany();
const hydrated = useHydrated();

// The build year is pre-rendered; the visit year replaces it after hydration, so the two never mismatch.
const buildYear = new Date().getFullYear();
const year = computed(() => (hydrated.value ? new Date().getFullYear() : buildYear));
</script>

<!-- About the company, page links and the copyright line. -->
<template>
	<footer
		class="border-t border-(--c-border) bg-(--c-bg-secondary) pb-[env(safe-area-inset-bottom)]"
	>
		<div
			class="mx-auto grid max-w-(--container) gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(14rem,0.8fr)] lg:gap-16"
		>
			<div
				class="grid grid-cols-[4rem_minmax(0,1fr)] gap-5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:items-start"
			>
				<div
					class="self-start overflow-hidden rounded-[calc(var(--radius-card)*1.8)] border border-(--c-border) bg-(--c-bg-primary) p-3 shadow-(--shadow-sm)"
				>
					<img
						:src="profile.logo"
						:alt="profile.name"
						width="256"
						height="256"
						loading="lazy"
						decoding="async"
						class="h-auto w-full rounded-[calc(var(--radius-card)*1.1)] object-cover"
					/>
				</div>
				<div>
					<p
						class="m-0 text-sm font-semibold tracking-[0.2em] text-(--c-text-muted) uppercase"
					>
						{{ t('About company') }}
					</p>
					<p class="mt-3 mb-0 text-xl font-semibold text-(--c-text-strong)">
						{{ profile.name }}
					</p>
					<p class="mt-3 mb-0 max-w-2xl text-sm leading-7 text-(--c-text)">
						{{ text.description }}
					</p>
				</div>
			</div>

			<div class="flex flex-col gap-4">
				<p
					class="m-0 text-sm font-semibold tracking-[0.2em] text-(--c-text-muted) uppercase"
				>
					{{ t('Pages') }}
				</p>
				<nav :aria-label="t('Footer page navigation')">
					<ul class="m-0 list-none space-y-3 p-0">
						<li v-for="page in pageLinks" :key="page.path">
							<RouterLink
								:to="page.path"
								class="theme-focus inline-flex min-h-11 items-center rounded-md text-base font-medium text-(--c-text-strong) no-underline underline-offset-4 hover:underline"
							>
								{{ t(page.label) }}
							</RouterLink>
						</li>
					</ul>
				</nav>
			</div>
		</div>

		<div class="border-t border-(--c-border)">
			<div
				class="mx-auto flex max-w-(--container) px-4 py-4 text-sm text-(--c-text-muted) sm:px-6"
			>
				<p class="m-0">
					&copy; {{ year }} {{ profile.name }}. {{ t('All rights reserved.') }}
				</p>
			</div>
		</div>
	</footer>
</template>
