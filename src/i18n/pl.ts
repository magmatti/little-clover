export const pl = {
  "action.call": "Zadzwoń",
  "action.callNumber": "Zadzwoń: {phone}",
  "action.goHome": "Wróć na stronę główną",
  "action.whatsapp": "Napisz na WhatsApp",
  "common.copyright": "© {year} {name}",
  "common.interiorAlt": "Wnętrze kwiaciarni pełne kwiatów",
  "common.orderQuestion": "Chcesz zamówić bukiet lub wieniec?",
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
  "services.pageTitle": "Usługi – {name}",
  "services.description":
    "Bukiety i kompozycje kwiatowe, florystyka żałobna, bukiety ślubne i dekoracje oraz dostawa kwiatów na terenie Rabki-Zdroju i okolic.",
  "services.intro.title": "Co robimy",
  "services.intro.text":
    "Od ponad 30 lat układamy kwiaty na najważniejsze chwile. Doradzimy w wyborze kwiatów i kolorów, a całość przygotujemy na wskazany dzień.",
  "services.intro.photoAlt": "Bukiety z różami i gerberami",
  "services.bouquets.title": "Bukiety i kompozycje kwiatowe",
  "services.bouquets.p1":
    "Bukiety na urodziny, imieniny, rocznice, Dzień Matki i Walentynki. Kompozycje w koszach i flowerboxach. Kolory i rozmiar dobierzemy do okazji i budżetu.",
  "services.funeral.title": "Florystyka żałobna",
  "services.funeral.p1":
    "Wieńce, wiązanki i stroiki pogrzebowe, z napisem na szarfie według Twojego uznania.",
  "services.wedding.title": "Bukiety ślubne i dekoracje",
  "services.wedding.p1": "Bukiety ślubne i dekoracje kościoła.",
  "services.wedding.p2": "Dekoracje lokali na śluby oraz komunie.",
  "services.wedding.p3":
    "Szczegóły i termin najlepiej ustalić z wyprzedzeniem, telefonicznie lub na miejscu.",
  "services.delivery.title": "Dostawa kwiatów",
  "services.delivery.p1": "Dowozimy kwiaty na terenie Rabki-Zdroju i okolic.",
  "services.delivery.p2": "Zadzwoń, a ustalimy adres i godzinę dostawy.",
} as const;

export type TranslationKey = keyof typeof pl;
export type Dictionary = Record<TranslationKey, string>;
