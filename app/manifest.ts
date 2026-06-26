import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LPK SO Kaidou Gakuin",

    short_name: "Kaidou",

    description:
      "LPK SO Kaidou Gakuin membantu generasi Indonesia bekerja di Jepang melalui Program Magang dan Tokutei Ginou.",

    start_url: "/",

    display: "standalone",

    background_color: "#ffffff",

    theme_color: "#dc2626",

    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },

      {
        src: "/gallery/logo.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}