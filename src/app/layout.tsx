import type { Metadata } from "next";
import localFont from "next/font/local";
import { SHOW_DRAFT } from "@/lib/draft";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { site } from "@/site.config";
import "./globals.css";

// Polices auto-hébergées (fichiers dans app/fonts, licence SIL Open Font) :
// aucune requête vers Google côté visiteur.
const headingFont = localFont({
  variable: "--font-heading",
  display: "swap",
  src: [
    { path: "./fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
  ],
});

const bodyFont = localFont({
  variable: "--font-body",
  display: "swap",
  src: [
    { path: "./fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: {
    // Boutique en ligne : marque + promesse (pas de référencement local)
    default: `${SITE_NAME} · Les bonnes trouvailles du quotidien`,
    template: `%s · ${SITE_NAME}`,
  },
  metadataBase: new URL(SITE_URL),
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: SITE_NAME,
    images: [{ url: site.photoPrincipale.src, alt: site.photoPrincipale.alt }],
  },
  // Indexation uniquement en production ; local et previews restent invisibles pour Google.
  robots: SHOW_DRAFT ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
