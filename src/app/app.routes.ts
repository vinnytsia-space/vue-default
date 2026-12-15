import type { RouteRecordRaw } from 'vue-router';

/**
 * Every page is lazy. vite-ssg pre-renders each path without a parameter, plus `/404` through the catch-all route
 * (written as 404.html). A new page goes before the catch-all route.
 */
export const routes: RouteRecordRaw[] = [
	{ path: '/', component: () => import('./pages/landing/landing.page.vue') },
	{ path: '/:pathMatch(.*)*', component: () => import('./pages/not-found/not-found.page.vue') },
];
