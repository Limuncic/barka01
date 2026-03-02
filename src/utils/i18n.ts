import { Lang, translations } from '../data/translations';

export const LANG_KEY = 'barka_lang';

export function getInitialLang(): Lang {
  const stored = localStorage.getItem(LANG_KEY) as Lang | null;
  return stored && translations[stored] ? stored : 'en';
}

export function t(lang: Lang, key: string, replacements?: Record<string, string | number>): string {
  const raw = translations[lang][key] ?? translations.en[key] ?? key;
  if (!replacements) return raw;
  return Object.entries(replacements).reduce(
    (acc, [k, v]) => acc.replace(`{${k}}`, String(v)),
    raw,
  );
}
