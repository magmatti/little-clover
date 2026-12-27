export const pl = {
  "action.call": "Zadzwoń",
  "action.callNumber": "Zadzwoń: {phone}",
  "action.goHome": "Wróć na stronę główną",
  "action.whatsapp": "Napisz na WhatsApp",
  "common.copyright": "© {year} {name}",
  "common.interiorAlt": "Wnętrze kwiaciarni pełne kwiatów",
  "contact.whatsapp": "WhatsApp",
  "langSwitch.label": "Język / Language",
  "maintenance.pageTitle": "Strona chwilowo niedostępna – {name}",
  "maintenance.description":
    "Strona Kwiaciarni Koniczynka w Rabce-Zdroju jest chwilowo niedostępna. Zamówienia przyjmujemy telefonicznie lub przez WhatsApp.",
  "maintenance.title": "Strona chwilowo niedostępna",
  "maintenance.lead": "Trwają prace techniczne. Wkrótce wracamy.",
  "maintenance.orders":
    "Kwiaciarnia działa normalnie. Zamówienia przyjmujemy telefonicznie lub przez WhatsApp.",
  "maintenance.photoAlt": "Wejście do kwiaciarni",
  "nav.contact": "Kontakt",
  "nav.closeMenu": "Zamknij menu",
  "nav.gallery": "Galeria",
  "nav.home": "Strona główna",
  "nav.homeLabel": "{name} – strona główna",
  "nav.label": "Menu",
  "nav.openMenu": "Otwórz menu",
  "nav.services": "Usługi",
  "notFound.code": "404",
  "notFound.lead":
    "Strona, której szukasz, nie istnieje lub została przeniesiona.",
  "notFound.links": "Możesz przejść do:",
  "notFound.navLabel": "Strony",
  "notFound.pageTitle": "Nie znaleziono strony – {name}",
  "notFound.title": "Nie znaleziono strony",
} as const;

export type TranslationKey = keyof typeof pl;
export type Dictionary = Record<TranslationKey, string>;
