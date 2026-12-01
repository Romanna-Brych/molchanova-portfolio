import oldLion from "../assets/images/projects/old-lion.webp";
import oldLion2x from "../assets/images/projects/old-lion@2x.webp";
import pagefolk from "../assets/images/projects/pagefolk.webp";
import pagefolk2x from "../assets/images/projects/pagefolk@2x.webp";
import giftifycorp from "../assets/images/projects/giftifycorp.webp";
import giftifycorp2x from "../assets/images/projects/giftifycorp@2x.webp";
import levelup from "../assets/images/projects/levelup.webp";
import levelup2x from "../assets/images/projects/levelup@2x.webp";
import divyaSpa from "../assets/images/projects/divya-spa.webp";
import divyaSpa2x from "../assets/images/projects/divya-spa@2x.webp";

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  image2x: string;
  imageAlt: string;
  caseUrl: string;
  angle: number;
  clipAngle: number;
  mobileHeight: number;
  desktop: { left: number; top: number; clipLeft: number; clipTop: number };
}

// Case URLs and individual rotations come from the Figma prototype.
// CSS rotation runs in the opposite direction to Figma's rotation property.
export const projects: readonly Project[] = [
  {
    id: "old-lion",
    title: "Old Lion",
    description: "Лендінг спільноти",
    image: oldLion,
    image2x: oldLion2x,
    imageAlt: "Лендінг Old Lion Community з мобільними екранами та ілюстрацією лева",
    caseUrl: "https://www.behance.net/gallery/258556329/Old-Lion-Community-Landing-Page-UIUX-Design?platform=direct",
    angle: -5.75,
    clipAngle: -6.66,
    mobileHeight: 365,
    desktop: { left: 14, top: 37, clipLeft: 111, clipTop: -26 },
  },
  {
    id: "pagefolk",
    title: "PageFolk",
    description: "Мобільний застосунок",
    image: pagefolk,
    image2x: pagefolk2x,
    imageAlt: "Екрани мобільного застосунку книжкової спільноти PageFolk",
    caseUrl: "https://www.behance.net/gallery/257513003/PageFolk-Book-Community-App-UXUI-Case-Study",
    angle: 4.72,
    clipAngle: 6.65,
    mobileHeight: 360,
    desktop: { left: 29.28, top: 115, clipLeft: 156, clipTop: -31 },
  },
  {
    id: "giftifycorp",
    title: "GiftifyCorp",
    description: "Корпоративний вебсервіс",
    image: giftifycorp,
    image2x: giftifycorp2x,
    imageAlt: "Інтерфейси платформи корпоративних подарунків GiftifyCorp",
    caseUrl: "https://www.behance.net/gallery/255998601/GiftifyCorp-Corporate-Gifting-Platform-UXUI",
    angle: 2.23,
    clipAngle: 2.14,
    mobileHeight: 348,
    desktop: { left: 47.83, top: 30, clipLeft: 150, clipTop: -30 },
  },
  {
    id: "levelup",
    title: "LevelUP",
    description: "Освітній інтерактив",
    image: levelup,
    image2x: levelup2x,
    imageAlt: "Інтерактив LevelUP із теорії ймовірності з кольоровими кульками",
    caseUrl: "https://www.behance.net/gallery/258253893/LevelUP-teorja-jmovrnost-UXUI-Design",
    angle: -5.34,
    clipAngle: -5.31,
    mobileHeight: 363,
    desktop: { left: 67.15, top: 87, clipLeft: 127, clipTop: -25 },
  },
  {
    id: "divya-spa",
    title: "Divya Spa",
    description: "Редизайн вебсайту",
    image: divyaSpa,
    image2x: divyaSpa2x,
    imageAlt: "Редизайн сайту Divya Spa з фотографіями спа-інтер’єру",
    caseUrl: "https://www.behance.net/gallery/251847089/Divya-Spa-Website-Redesign",
    angle: 5.36,
    clipAngle: 7.95,
    mobileHeight: 363,
    desktop: { left: 84.8, top: 102, clipLeft: 170, clipTop: -30 },
  },
];
