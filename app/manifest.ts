import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jhon Orozco | Integración de Sistemas y Desarrollo de Software",
    short_name: "Jhon Orozco",
    description:
      "Integración de sistemas, automatización de procesos y desarrollo de software para empresas.",
    start_url: "/",
    display: "standalone",
    lang: "es",
    background_color: "#ffffff",
    theme_color: "#1e3a8a",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
