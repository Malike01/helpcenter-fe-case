export const TEXTS = {
  // General and repetitive words
  common: {
    searchPlaceholder: "Ara..",
    yes: "Evet",
    no: "Hayır",
    goBack: "Geri Dön",
    categories: "Kategoriler",
  },
  
  // Only related to the Help Center page
  helpCenter: {
    title: "Yardım Merkezi",
    welcome: "Yardım Merkezine Hoş Geldiniz",
    description: "Sık sorulan sorulara göz atabilir, işlemlerinizle ilgili hızlıca destek alabilir ve aradığınız yanıta kolayca ulaşabilirsiniz.",
    liveSupportBtn: "Canlı Desteğe Bağlan",
  },
  
  // Related to feedback or survey areas
  feedback: {
    usefulQuestion: "Bu İçeriği Faydalı Buldunuz mu?",
    description: "Lorem ipsum color Lorem ipsum color\nLorem ipsum color",
    votes: (count: number) => `(${count})`
  }
} as const;