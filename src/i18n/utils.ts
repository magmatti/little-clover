import { getRelativeLocaleUrl } from "astro:i18n";
import type { TranslationKey } from "./pl";
import {
  defaultLang,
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
