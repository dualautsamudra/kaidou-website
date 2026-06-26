export interface FooterMenu {
  href: string;
  key: "home" | "program" | "gallery" | "about" | "faq" | "contact";
}

export interface FooterProgram {
  key: "internship" | "tokutei" | "language" | "interview";
}

export const footerMenus: FooterMenu[] = [
  { key: "home", href: "#home" },
  { key: "program", href: "#program" },
  { key: "gallery", href: "#gallery" },
  { key: "about", href: "#about" },
  { key: "faq", href: "#faq" },
  { key: "contact", href: "#contact" },
];

export const footerPrograms: FooterProgram[] = [
  { key: "internship" },
  { key: "tokutei" },
  { key: "language" },
  { key: "interview" },
];
