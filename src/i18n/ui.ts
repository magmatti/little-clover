import { en } from "./en";
import { pl, type Dictionary } from "./pl";

export const languages = { pl: "Polski", en: "English" } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

export const defaultLang: Lang = "pl";

export const formatLocales: Record<Lang, string> = { pl: "pl-PL", en: "en-GB" };

export const ui: Record<Lang, Dictionary> = { pl, en };

export const routes = {
  home: { pl: "", en: "" },
  services: { pl: "uslugi", en: "services" },
  gallery: { pl: "galeria", en: "gallery" },
  contact: { pl: "kontakt", en: "contact" },
} as const satisfies Record<string, Record<Lang, string>>;
export type PageKey = keyof typeof routes;
