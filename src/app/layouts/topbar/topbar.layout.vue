<script setup lang="ts">
import { useThemeMode } from '@wawjs/vue-core';
import Menu from '@wawjs/vue-prime/menu';
import type { MenuItem } from '@wawjs/vue-prime/menuitem';
import { useTranslate } from '@wawjs/vue-translate';
import { computed, useTemplateRef } from 'vue';
import { useCompany } from '../../feature/company/company.store';

const { t, language, languages, setLanguage } = useTranslate();
const { profile } = useCompany();
const { mode, setMode } = useThemeMode();
const menu = useTemplateRef<InstanceType<typeof Menu>>('menu');

const index = computed(() => languages.findIndex(item => item.code === language.value));
const current = computed(() => languages[index.value] ?? languages[0]);
const next = computed(() => languages[(index.value + 1) % languages.length]);
const items = computed<MenuItem[]>(() =>
	languages.map(item => ({
		key: item.code,
		label: item.nativeName,
		command: () => void setLanguage(item.code),
	})),
);
const languageOf = (code: unknown) => languages.find(item => item.code === code);

// The saved mode is known only in the browser; the icons follow <html data-mode> through CSS until then.
const toggleMode = () => setMode(mode.value === 'dark' ? 'light' : 'dark');

const roundButton =
	'theme-interactive theme-focus inline-flex h-11 items-center justify-center rounded-full text-(--c-text-strong) hover:bg-(--c-bg-tertiary)';
</script>

<!-- Logo, company name, language switch and menu, light and dark mode. -->
<template>
	<header
		class="relative z-50 border-b border-(--c-border) bg-(--c-bg-secondary)/95 pt-[env(safe-area-inset-top)] backdrop-blur"
	>
		<div
			class="mx-auto flex min-h-16 w-full max-w-(--container) items-center justify-between px-4 py-3 sm:px-6"
		>
			<RouterLink
				to="/"
				:aria-label="t('Go to home page')"
				class="theme-focus inline-flex min-h-11 min-w-11 items-center gap-3 rounded-(--radius-btn) no-underline"
			>
				<img :src="profile.logo" alt="" width="40" height="40" class="h-10 w-auto" />
				<span
					class="hidden text-sm font-semibold tracking-[0.16em] text-(--c-text-strong) sm:inline"
				>
					{{ profile.name }}
				</span>
			</RouterLink>

			<div class="flex items-center gap-2">
				<div
					class="flex items-center gap-1 rounded-full border border-(--c-border) bg-(--c-bg-primary) p-1 shadow-(--shadow-sm)"
				>
					<button
						v-if="next && current"
						type="button"
						:aria-label="`${t('Switch language to')} ${next.nativeName}`"
						:class="[roundButton, 'gap-2 px-3']"
						@click="setLanguage(next.code)"
					>
						<img
							v-if="current.flag"
							:src="current.flag"
							:alt="current.nativeName"
							width="28"
							height="20"
							class="h-5 w-7 rounded-[4px] border border-black/10 object-cover"
						/>
					</button>
					<button
						type="button"
						:aria-label="t('Open language menu')"
						aria-haspopup="menu"
						aria-controls="topbar-language-menu"
						:class="[roundButton, 'w-11']"
						@click="menu?.toggle($event)"
					>
						<span class="material-symbols-outlined text-[20px]" aria-hidden="true">
							arrow_drop_down
						</span>
					</button>
					<Menu
						id="topbar-language-menu"
						ref="menu"
						:model="items"
						popup
						unstyled
						:pt="{
							root: {
								class: 'z-50 mt-2 min-w-48 rounded-2xl border border-(--c-border) bg-(--c-bg-primary) p-1 shadow-(--shadow-md)',
							},
							list: { class: 'm-0 list-none p-0 outline-none' },
						}"
					>
						<template #item="{ item, props }">
							<a
								v-bind="props.action"
								:lang="languageOf(item.key)?.htmlLang ?? item.key"
								class="theme-interactive flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-(--radius-btn) px-3 py-2 text-left text-sm text-(--c-text) no-underline hover:bg-(--c-bg-tertiary)"
							>
								<img
									v-if="languageOf(item.key)?.flag"
									:src="languageOf(item.key)?.flag"
									alt=""
									width="28"
									height="20"
									class="h-5 w-7 rounded-[4px] border border-black/10 object-cover"
								/>
								<span :class="{ 'font-semibold': item.key === language }">
									{{ item.label }}
								</span>
							</a>
						</template>
					</Menu>
				</div>

				<button
					type="button"
					:aria-label="
						t(mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode')
					"
					:class="[roundButton, 'w-11 border border-(--c-border) bg-(--c-bg-primary)']"
					@click="toggleMode"
				>
					<!-- Both icons are rendered; CSS shows the one for <html data-mode>, which the inline script in
						index.html sets before first paint, so the pre-rendered icon is never wrong. -->
					<span
						class="topbar-mode-icon-light material-symbols-outlined text-[22px]"
						aria-hidden="true"
					>
						dark_mode
					</span>
					<span
						class="topbar-mode-icon-dark material-symbols-outlined text-[22px]"
						aria-hidden="true"
					>
						light_mode
					</span>
				</button>
			</div>
		</div>
	</header>
</template>
