import { ar, type Dictionary } from './ar';
import { en } from './en';

export type Lang = 'ar' | 'en';

export const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
export const SITE_URL = (import.meta.env.SITE || 'https://basitix.com').replace(/\/+$/, '');
export const SUPPORTED_LANGS: readonly Lang[] = ['ar', 'en'] as const;

export function getDictionary(lang: Lang): Dictionary {
  return lang === 'en' ? en : ar;
}

export function getAlternateLang(lang: Lang): Lang {
  return lang === 'ar' ? 'en' : 'ar';
}

/**
 * Prefixes static asset URLs with BASE_PATH so both root hosting and GitHub Pages subpaths work.
 */
export function assetPath(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const cleaned = path.replace(/^\/+/, '');
  return `${BASE_PATH}/${cleaned}`;
}

/**
 * Ensures leading BASE_PATH and trailing slash for every internal route.
 * Example (root): buildPath('ar', 'products/crm') -> '/ar/products/crm/'
 * Example (GH Pages): buildPath('ar', 'products/crm') -> '/Basitix-website/ar/products/crm/'
 */
export function buildPath(lang: Lang, subPath = ''): string {
  const cleaned = subPath.replace(/^\/+|\/+$/g, '');
  return cleaned ? `${BASE_PATH}/${lang}/${cleaned}/` : `${BASE_PATH}/${lang}/`;
}

export function buildAbsoluteUrl(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withSlash = normalized.endsWith('/') ? normalized : `${normalized}/`;
  return `${SITE_URL}${withSlash}`;
}

/**
 * Replaces the leading /ar/ or /en/ prefix with targetLang, keeping BASE_PATH and the exact subpath.
 */
export function switchLangPath(currentPathname: string, targetLang: Lang): string {
  const withoutBase =
    BASE_PATH && currentPathname.startsWith(BASE_PATH)
      ? currentPathname.slice(BASE_PATH.length) || '/'
      : currentPathname;
  const match = withoutBase.match(/^\/(ar|en)(\/.*)?$/);
  if (!match) {
    return `${BASE_PATH}/${targetLang}/`;
  }
  const rest = match[2] || '/';
  const normalized = rest.endsWith('/') ? rest : `${rest}/`;
  return `${BASE_PATH}/${targetLang}${normalized}`;
}
