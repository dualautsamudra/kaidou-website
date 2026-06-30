import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LPK SO Kaidou Gakuin",
    short_name: "SO Kaidou",
    description:
      "LPK SO Kaidou Gakuin - Program Magang Jepang & Tokutei Ginou",

    start_url: "/",

    display: "standalone",

    background_color: "#ffffff",

    theme_color: "#dc2626",

    lang: "id",

    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}