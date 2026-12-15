// The development settings. Production builds use environment.prod.ts instead (the alias in vite.config.ts).
import { environment as environmentProd } from './environment.prod';

export const environment: typeof environmentProd = {
	...environmentProd,
	production: false,
};
