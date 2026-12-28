import type { ImageMetadata } from "astro";
import bouquet1 from "../assets/photos/gallery/bouquets/bouquet1.jpg";
import bouquet2 from "../assets/photos/gallery/bouquets/bouquet2.jpg";
import bouquet3 from "../assets/photos/gallery/bouquets/bouquet3.jpg";
import bouquet4 from "../assets/photos/gallery/bouquets/bouquet4.jpg";
import bouquet5 from "../assets/photos/gallery/bouquets/bouquet5.jpg";
import bouquet6 from "../assets/photos/gallery/bouquets/bouquet6.jpg";
import bouquet7 from "../assets/photos/gallery/bouquets/bouquet7.jpg";
import bouquet8 from "../assets/photos/gallery/bouquets/bouquet8.jpg";
import bouquet9 from "../assets/photos/gallery/bouquets/bouquet9.jpg";
import funeral1 from "../assets/photos/gallery/funerals/funeral1.jpg";
import funeral2 from "../assets/photos/gallery/funerals/funeral2.jpg";
import funeral3 from "../assets/photos/gallery/funerals/funeral3.jpg";
import funeral4 from "../assets/photos/gallery/funerals/funeral4.jpg";
import funeral5 from "../assets/photos/gallery/funerals/funeral5.jpg";
import funeral6 from "../assets/photos/gallery/funerals/funeral6.jpg";
import funeral7 from "../assets/photos/gallery/funerals/funeral7.jpg";
import wedding1 from "../assets/photos/gallery/weddings/wedding1.webp";
import wedding2 from "../assets/photos/gallery/weddings/wedding2.jpg";
import type { Lang } from "../i18n/ui";

interface Photo {
  image: ImageMetadata;
  alt: Record<Lang, string>;
}

type Category = "bouquets" | "weddings" | "funerals";

export const gallery: Record<Category, Photo[]> = {
  bouquets: [
    {
      image: bouquet1,
      alt: {
        pl: "Bukiet róż i gerber w białym flowerboxie",
        en: "Roses and gerberas in a white flower box",
      },
    },
    {
      image: bouquet2,
      alt: {
        pl: "Różowy bukiet z woskownicą",
        en: "Pink bouquet with waxflower",
      },
    },
    {
      image: bouquet3,
      alt: {
        pl: "Kompozycja w różowym flowerboxie",
        en: "Arrangement in a pink flower box",
      },
    },
    {
      image: bouquet4,
      alt: {
        pl: "Kompozycja z różami i gerberami",
        en: "Arrangement with roses and gerberas",
      },
    },
    {
      image: bouquet5,
      alt: {
        pl: "Bukiet z róż brzoskwiniowych",
        en: "Bouquet of peach roses",
      },
    },
    {
      image: bouquet6,
      alt: {
        pl: "Czerwone róże w czerwonym pudełku",
        en: "Red roses in a red box",
      },
    },
    {
      image: bouquet7,
      alt: {
        pl: "Bukiet z róż łososiowych w wazonie",
        en: "Bouquet of salmon roses in a vase",
      },
    },
    {
      image: bouquet8,
      alt: {
        pl: "Delikatna kompozycja z różowych róż",
        en: "Delicate arrangement of pink roses",
      },
    },
    {
      image: bouquet9,
      alt: {
        pl: "Dwie kompozycje w białych pudełkach",
        en: "Two arrangements in white boxes",
      },
    },
  ],
  weddings: [
    {
      image: wedding1,
      alt: {
        pl: "Dekoracja ołtarza z białych kwiatów",
        en: "Altar decoration made of white flowers",
      },
    },
    {
      image: wedding2,
      alt: {
        pl: "Kompozycja z gerber na ołtarzu",
        en: "Gerbera arrangement on an altar",
      },
    },
  ],
  funerals: [
    {
      image: funeral1,
      alt: { pl: "Wieniec z białych róż", en: "Wreath of white roses" },
    },
    {
      image: funeral2,
      alt: {
        pl: "Wieniec w kształcie serca z czerwonych róż",
        en: "Heart-shaped wreath of red roses",
      },
    },
    {
      image: funeral3,
      alt: { pl: "Wieniec pogrzebowy", en: "Funeral wreath" },
    },
    {
      image: funeral4,
      alt: {
        pl: "Wieniec pogrzebowy z szarfą",
        en: "Funeral wreath with a ribbon",
      },
    },
    {
      image: funeral5,
      alt: { pl: "Wiązanka pogrzebowa", en: "Funeral spray" },
    },
    {
      image: funeral6,
      alt: { pl: "Wieniec pogrzebowy", en: "Funeral wreath" },
    },
    {
      image: funeral7,
      alt: {
        pl: "Wiązanka z białych i czerwonych kwiatów",
        en: "Spray of white and red flowers",
      },
    },
  ],
};
