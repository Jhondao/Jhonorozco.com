import type { Metadata } from "next";

export const siteUrl = "https://jhonorozco.com";
export const siteName = "Jhon Orozco | Integración y Desarrollo de Software";

// Shared Open Graph fields. Pages that define their own `openGraph` replace the
// parent object entirely (Next.js does not deep-merge it), so they spread this.
export const baseOpenGraph: NonNullable<Metadata["openGraph"]> = {
  type: "website",
  locale: "es_CO",
  siteName,
  images: [
    {
      url: "/og-image.png",
      width: 1200,
      height: 630,
      alt: "Jhon Orozco - Integración de Sistemas y Desarrollo de Software",
    },
  ],
};
