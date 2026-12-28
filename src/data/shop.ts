const postalCode = "34-700";
const town = "Rabka-Zdrój";

export const shop = {
  name: "Kwiaciarnia Koniczynka",
  shortName: "Koniczynka",
  displayName: "Kwiaciarnia „Koniczynka”",
  legalName: "Kwiaciarnia „Koniczynka” Małgorzata Wójtowicz",
  phone: "606 719 452",
  phoneInternational: "+48 606 719 452",
  phoneHref: "tel:+48606719452",
  whatsappHref: "https://wa.me/48606719452",
  email: "kwiaty.rabka@gmail.com",
  emailHref: "mailto:kwiaty.rabka@gmail.com",
  street: "ul. Jana Kilińskiego 46B",
  postalCode,
  town,
  city: `${postalCode} ${town}`,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Kwiaciarnia%20Koniczynka%2C%20Jana%20Kili%C5%84skiego%2046B%2C%2034-700%20Rabka-Zdr%C3%B3j",
  mapEmbedHref: {
    pl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2585.4720402349635!2d19.931841!3d49.607704899999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47160b7c93d27c29%3A0xd63ef4f9bd7ae2bf!2sKwiaciarnia%20%22Koniczynka%22%20Ma%C5%82gorzata%20W%C3%B3jtowicz!5e0!3m2!1spl!2spl!4v1798417869449!5m2!1spl!2spl",
    en: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2585.4720402349635!2d19.931841!3d49.607704899999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47160b7c93d27c29%3A0xd63ef4f9bd7ae2bf!2sKwiaciarnia%20%22Koniczynka%22%20Ma%C5%82gorzata%20W%C3%B3jtowicz!5e0!3m2!1sen!2spl!4v1798417911324!5m2!1sen!2spl",
  },
  rating: 4.6,
  ratingMax: 5,
  ratingDate: new Date("2026-12-28"),
  hours: {
    weekdays: { opens: "8:00", closes: "17:00" },
    saturday: { opens: "8:00", closes: "16:00" },
  },
  nip: "7351013517",
  regon: "490587126",
  bank: {
    recipient: "Kwiaciarnia Koniczynka Małgorzata Wójtowicz",
    name: "Bank Spółdzielczy w Rabie Wyżnej",
    account: "49 8815 0002 0000 0027 2003 0001",
    iban: "PL49 8815 0002 0000 0027 2003 0001",
    swift: "POLUPLPR",
  },
} as const;
