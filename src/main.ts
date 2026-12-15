import '@wawjs/vue-core/startup.css';
import './styles/tailwind.css';
import './styles.scss';
import PrimeVue from '@wawjs/vue-prime/config';
import { translatePlugin } from '@wawjs/vue-translate';
import { ViteSSG } from 'vite-ssg';
import { primeOptions, translateConfig } from './app/app.config';
import App from './app/app.vue';
import { routes } from './app/app.routes';

/**
 * vite-ssg renders every route to HTML at build time and hydrates it in the browser. It installs the router and
 * @unhead/vue (page meta) itself; the plugins of this site are added here.
 */
export const createApp = ViteSSG(
	App,
	{
		routes,
		scrollBehavior: (to, _from, saved) =>
			saved ?? (to.hash ? { el: to.hash, behavior: 'smooth' } : { top: 0 }),
	},
	({ app }) => {
		app.use(translatePlugin(translateConfig));
		app.use(PrimeVue, primeOptions);
	},
);
