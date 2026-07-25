import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CoreShift — Jejum que se adapta",
    short_name: "CoreShift",
    description:
      "Controle sua janela alimentar e desenvolva consistência sem culpa.",
    start_url: "/hoje",
    display: "standalone",
    background_color: "#07090c",
    theme_color: "#07090c",
    orientation: "portrait",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
