<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { useJsonLd } from '@wawjs/vue-core';

/** The head tags that are the same on every page: author, site name, locale and the schema.org block. */
const props = defineProps<{ name: string; locale: string; jsonLd: Record<string, unknown> }>();

useHead({
	meta: [
		{ name: 'author', content: () => props.name },
		{ property: 'og:site_name', content: () => props.name },
		{ property: 'og:locale', content: () => props.locale },
	],
});
useJsonLd(() => props.jsonLd, 'company-structured-data');
</script>

<template></template>
