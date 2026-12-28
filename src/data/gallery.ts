import type { ImageMetadata } from "astro";
import delicatePinkRoses from "../assets/photos/bouquets/delicate_pink_roses.jpg";
import peachRoses from "../assets/photos/bouquets/peach_roses.jpg";
import pinkFlowerbox from "../assets/photos/bouquets/pink_flowerbox.jpg";
import pinkWaxflower from "../assets/photos/bouquets/pink_waxflower.jpg";
import redFlowerbox from "../assets/photos/bouquets/red_flowerbox.jpg";
import rosesGerberas from "../assets/photos/bouquets/roses_gerberas.jpg";
import salmonRosesVase from "../assets/photos/bouquets/salmon_roses_vase.jpg";
import twoWhiteFlowerboxes from "../assets/photos/bouquets/two_white_flowerboxes.jpg";
import whiteFlowerbox from "../assets/photos/bouquets/white_flowerbox.jpg";
import heartPurplePink from "../assets/photos/funerals/heart_purple_pink.jpg";
import heartRedRoses from "../assets/photos/funerals/heart_red_roses.jpg";
import sprayWhiteRed from "../assets/photos/funerals/spray_white_red.jpg";
import wreathBurgundyPink from "../assets/photos/funerals/wreath_burgundy_pink.jpg";
import wreathOrangeRoses from "../assets/photos/funerals/wreath_orange_roses.jpg";
import wreathPurple from "../assets/photos/funerals/wreath_purple.jpg";
import wreathWhiteRoses from "../assets/photos/funerals/wreath_white_roses.jpg";
import altarGerberas from "../assets/photos/weddings/altar_gerberas.jpg";
import altarWhiteFlowers from "../assets/photos/weddings/altar_white_flowers.webp";
import type { Lang } from "../i18n/ui";

interface Photo {
  image: ImageMetadata;
  alt: Record<Lang, string>;
}

type Category = "bouquets" | "weddings" | "funerals";

export const gallery: Record<Category, Photo[]> = {
  bouquets: [
    {
      image: whiteFlowerbox,
      alt: {
        pl: "Bukiet róż i gerber w białym flowerboxie",
        en: "Roses and gerberas in a white flower box",
      },
    },
    {
      image: pinkWaxflower,
      alt: {
        pl: "Różowy bukiet z woskownicą",
        en: "Pink bouquet with waxflower",
      },
    },
    {
      image: pinkFlowerbox,
      alt: {
        pl: "Kompozycja w różowym flowerboxie",
        en: "Arrangement in a pink flower box",
      },
    },
    {
      image: rosesGerberas,
      alt: {
        pl: "Kompozycja z różami i gerberami",
        en: "Arrangement with roses and gerberas",
      },
    },
    {
      image: peachRoses,
      alt: {
        pl: "Bukiet z róż brzoskwiniowych",
        en: "Bouquet of peach roses",
      },
    },
    {
      image: redFlowerbox,
      alt: {
        pl: "Czerwone róże w czerwonym pudełku",
        en: "Red roses in a red box",
      },
    },
    {
      image: salmonRosesVase,
      alt: {
        pl: "Bukiet z róż łososiowych w wazonie",
        en: "Bouquet of salmon roses in a vase",
      },
    },
    {
      image: delicatePinkRoses,
      alt: {
        pl: "Delikatna kompozycja z różowych róż",
        en: "Delicate arrangement of pink roses",
      },
    },
    {
      image: twoWhiteFlowerboxes,
      alt: {
        pl: "Dwie kompozycje w białych pudełkach",
        en: "Two arrangements in white boxes",
      },
    },
  ],
  weddings: [
    {
      image: altarWhiteFlowers,
      alt: {
        pl: "Dekoracja ołtarza z białych kwiatów",
        en: "Altar decoration made of white flowers",
      },
    },
    {
      image: altarGerberas,
      alt: {
        pl: "Kompozycja z gerber na ołtarzu",
        en: "Gerbera arrangement on an altar",
      },
    },
  ],
  funerals: [
    {
      image: wreathWhiteRoses,
      alt: { pl: "Wieniec z białych róż", en: "Wreath of white roses" },
    },
    {
      image: heartRedRoses,
      alt: {
        pl: "Wieniec w kształcie serca z czerwonych róż",
        en: "Heart-shaped wreath of red roses",
      },
    },
    {
      image: wreathPurple,
      alt: { pl: "Wieniec pogrzebowy", en: "Funeral wreath" },
    },
    {
      image: heartPurplePink,
      alt: {
        pl: "Wieniec pogrzebowy z szarfą",
        en: "Funeral wreath with a ribbon",
      },
    },
    {
      image: wreathBurgundyPink,
      alt: { pl: "Wiązanka pogrzebowa", en: "Funeral spray" },
    },
    {
      image: wreathOrangeRoses,
      alt: { pl: "Wieniec pogrzebowy", en: "Funeral wreath" },
    },
    {
      image: sprayWhiteRed,
      alt: {
        pl: "Wiązanka z białych i czerwonych kwiatów",
        en: "Spray of white and red flowers",
      },
    },
  ],
};
