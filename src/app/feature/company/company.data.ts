import companyData from '../../../data/company/company.json';
import type { CompanyProfile, CompanyStructuredData, CompanyText } from './company.interface';
import { normalizeCompany } from './company.utils';

/** The shape of company.json as written by hand: any field may be missing. */
export type RawCompany = Partial<Omit<CompanyProfile, 'localized' | 'structuredData'>> & {
	localized?: Record<string, Partial<CompanyText> | undefined>;
	defaultSeo?: { robots?: string; twitterCard?: string };
	structuredData?: Partial<CompanyStructuredData>;
};

/** The company profile, bundled at build time from `src/data/company/company.json`. */
export const companyProfile: CompanyProfile = normalizeCompany(companyData as RawCompany);
