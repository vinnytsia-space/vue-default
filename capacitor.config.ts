import type { CapacitorConfig } from '@capacitor/cli';

/**
 * Ready for Capacitor: the site is static, so `npm run build` produces the whole app in dist. To ship it as
 * an Android or iOS app, set a real appId and appName, then run `npm i @capacitor/android` (or `@capacitor/ios`),
 * `npx cap add android` and, after every build, `npx cap sync`.
 */
const config: CapacitorConfig = {
	appId: 'work.webart.vuedefault',
	appName: 'Vue Default',
	webDir: 'dist',
};

export default config;
