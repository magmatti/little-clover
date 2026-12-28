import { getRelativeLocaleUrl } from "astro:i18n";
import type { TranslationKey } from "./pl";
import {
  defaultLang,
  formatLocales,
  languages,
  routes,
  ui,
  type Lang,
  type PageKey,
} from "./ui";

export function getLang(locale: string | undefined): Lang {
  return locale && locale in languages ? (locale as Lang) : defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(
    key: TranslationKey,
    params: Record<string, string | number> = {},
  ): string {
    return ui[lang][key].replace(/\{(\w+)\}/g, (match, name) =>
      String(params[name] ?? match),
    );
  };
}

export function getPageUrl(page: PageKey, lang: Lang): string {
  return getRelativeLocaleUrl(lang, routes[page][lang]);
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(formatLocales[lang], {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(date);
}

export function formatNumber(value: number, lang: Lang): string {
  return new Intl.NumberFormat(formatLocales[lang]).format(value);
}
