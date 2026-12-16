export const pl = {
  "action.callNumber": "Zadzwoń: {phone}",
  "action.whatsapp": "Napisz na WhatsApp",
  "common.copyright": "© {year} {name}",
  "langSwitch.label": "Język / Language",
  "maintenance.pageTitle": "Strona chwilowo niedostępna – {name}",
  "maintenance.description":
    "Strona Kwiaciarni Koniczynka w Rabce-Zdroju jest chwilowo niedostępna. Zamówienia przyjmujemy telefonicznie lub przez WhatsApp.",
  "maintenance.title": "Strona chwilowo niedostępna",
  "maintenance.lead": "Trwają prace techniczne. Wkrótce wracamy.",
  "maintenance.orders":
    "Kwiaciarnia działa normalnie. Zamówienia przyjmujemy telefonicznie lub przez WhatsApp.",
  "maintenance.photoAlt": "Wejście do kwiaciarni",
} as const;

export type TranslationKey = keyof typeof pl;
export type Dictionary = Record<TranslationKey, string>;
