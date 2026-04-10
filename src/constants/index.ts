import {
  CancelIcon,
  LiveStatusIcon,
  PlayIcon,
  VerifiedShieldIcon,
} from "@/assets/icons";
import { StaticImageData } from "next/image";

export const TEXTS = {
  // General and repetitive words
  common: {
    searchPlaceholder: "Ara..",
    yes: "Evet",
    no: "Hayır",
    goBack: "Geri Dön",
    categories: "Kategoriler",
  },

  helpCenter: {
    title: "Yardım Merkezi",
    welcome: "Yardım Merkezine Hoş Geldiniz",
    description:
      "Sık sorulan sorulara göz atabilir, işlemlerinizle ilgili hızlıca destek alabilir ve aradığınız yanıta kolayca ulaşabilirsiniz.",
    liveSupportBtn: "Canlı Desteğe Bağlan",
    noResult: "Arama kriterlerinize uygun sonuç bulunamadı.",
  },

  // Related to feedback or survey areas
  feedback: {
    usefulQuestion: "Bu İçeriği Faydalı Buldunuz mu?",
    description:
      "Geri bildiriminiz, içeriği daha iyi hale getirmemize yardımcı olur.",
    votes: (count: number) => `(${count})`,
    thankYou: "Geri bildiriminiz için teşekkürler!",
  },

  // Article detail page
  articleDetail: {
    contentNotFound: "İçerik bulunamadı.",
    articleNotFound: "Aradığınız makale bulunamadı.",
    goBackToHome: "Ana sayfaya dönün ve yardım konularına göz atın.",
  },
} as const;

export const iconMap: Record<string, StaticImageData> = {
  signal: LiveStatusIcon,
  shield: VerifiedShieldIcon,
  play: PlayIcon,
  cross: CancelIcon,
};
