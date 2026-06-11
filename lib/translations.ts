export const translations = {
  id: {
    navbar: {
      home: "Home",
      program: "Program",
      gallery: "Gallery",
      about: "Tentang Kami",
      faq: "FAQ",
      contact: "Kontak",
    },

    hero: {
      headline: "Mewujudkan Karir dan Masa Depan di Jepang",
      subheadline:
        "Program Magang dan Tokutei Ginou Bersama LPK Kaidou",
      magangButton: "Daftar Program Magang",
      tgButton: "Daftar Tokutei Ginou",
    },

    whyKaidou: {
      title: "Mengapa Memilih LPK Kaidou?",
      language: "Pelatihan Bahasa Jepang",
      company: "Kerjasama Perusahaan Jepang",
      visa: "Pendampingan Visa",
      alumni: "Alumni Berpengalaman",
    },

    program: {
      title: "Program Kami",

      magangTitle: "Program Magang Jepang",
      magangDesc:
        "Program pelatihan dan penempatan kerja di Jepang selama 3 tahun.",

      tgTitle: "Program Tokutei Ginou",
      tgDesc:
        "Program kerja profesional di Jepang dengan visa Tokutei Ginou.",

      consult: "Konsultasi Sekarang",
    },

    gallery: {
      title: "Galeri Kegiatan",
    },

    about: {
      title: "Tentang LPK Kaidou",
    },

    faq: {
      title: "Pertanyaan Umum",
    },

    contact: {
      title: "Hubungi Kami",
    },
  },

  jp: {
    navbar: {
      home: "ホーム",
      program: "プログラム",
      gallery: "ギャラリー",
      about: "会社概要",
      faq: "よくある質問",
      contact: "お問い合わせ",
    },

    hero: {
      headline: "日本でのキャリアと未来を実現する",
      subheadline:
        "LPKカイドウの技能実習・特定技能プログラム",
      magangButton: "技能実習に登録",
      tgButton: "特定技能に登録",
    },

    whyKaidou: {
      title: "LPKカイドウを選ぶ理由",
      language: "日本語教育",
      company: "日本企業との提携",
      visa: "ビザサポート",
      alumni: "経験豊富な卒業生",
    },

    program: {
      title: "プログラム",

      magangTitle: "技能実習プログラム",
      magangDesc:
        "3年間の日本就労・研修プログラム。",

      tgTitle: "特定技能プログラム",
      tgDesc:
        "特定技能ビザによる長期就労プログラム。",

      consult: "相談する",
    },

    gallery: {
      title: "活動ギャラリー",
    },

    about: {
      title: "LPKカイドウについて",
    },

    faq: {
      title: "よくある質問",
    },

    contact: {
      title: "お問い合わせ",
    },
  },
};

export type Language = "id" | "jp";
export const getTranslation = (
  lang: Language
) => {
  return translations[lang];
};