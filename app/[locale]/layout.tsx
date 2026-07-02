import type { Metadata, Viewport } from "next";
import { Poppins, Playfair_Display } from "next/font/google";

import { ThemeProvider } from "@/components/ThemeProvider";

import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";

import { cn } from "@/lib/utils";

import "../globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kaidou.co.id"),

  title: {
    default: "LPK SO Kaidou Gakuin",
    template: "%s | LPK SO Kaidou Gakuin",
  },

  description:
    "LPK SO Kaidou Gakuin merupakan Lembaga Pelatihan Kerja yang membantu generasi Indonesia bekerja di Jepang melalui Program Magang dan Tokutei Ginou.",

  keywords: [
    "LPK Jepang",
    "LPK Bekasi",
    "Magang Jepang",
    "Tokutei Ginou",
    "SSW Jepang",
    "Kerja Jepang",
    "LPK SO Kaidou Gakuin",
    "Belajar Bahasa Jepang",
  ],

  authors: [
    {
      name: "LPK SO Kaidou Gakuin",
    },
  ],

  creator: "LPK SO Kaidou Gakuin",

  publisher: "LPK SO Kaidou Gakuin",

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "https://kaidou.co.id",
    languages: {
      "id-ID": "https://kaidou.co.id/id",
      "ja-JP": "https://kaidou.co.id/jp",
    },
  },

  applicationName: "LPK SO Kaidou Gakuin",

  category: "education",

  referrer: "origin-when-cross-origin",

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },

  verification: {
    google: "xxxxxxxx",
  },

  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["ja_JP"],
    url: "https://kaidou.co.id",

    siteName: "LPK SO Kaidou Gakuin",

    title: "LPK SO Kaidou Gakuin",

    description:
      "Program Magang Jepang dan Tokutei Ginou terpercaya sejak 2016.",

    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "LPK SO Kaidou Gakuin",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "LPK SO Kaidou Gakuin",

    description:
      "Program Magang Jepang dan Tokutei Ginou terpercaya.",

    images: ["/og-image.webp"],

    creator: "@kaidou",

    site: "@kaidou",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "#ffffff",
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "#09090b",
    },
  ],
};

export default async function LocaleLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={cn(
        "h-full antialiased",
        poppins.variable,
        playfair.variable
      )}
    >
      <body className="min-h-screen bg-background text-foreground transition-colors duration-300">
        <a
          href="#main-content"
          className="
            sr-only
            focus:not-sr-only
            focus:absolute
            focus:left-4
            focus:top-4
            focus:z-[999]
            focus:rounded-lg
            focus:bg-red-600
            focus:px-4
            focus:py-2
            focus:text-white
            focus:outline-none
            focus:ring-2
            focus:ring-offset-2
          "
        >
          Skip to main content
        </a>

        <ThemeProvider>
          <NextIntlClientProvider
            locale={locale}
            messages={messages}
          >
            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}