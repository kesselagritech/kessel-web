import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Analytics } from "@vercel/analytics/next";

// Polices de la charte (KA-11 / KA-20), rangées dans app/fonts et servies par le site
// lui-même. Aucun appel à Google, ni par le visiteur ni pendant la construction sur
// Vercel (next/font/google faisait échouer la compilation par intermittence).
// Fichiers latins issus de Fontsource 5.3.1, licence SIL OFL 1.1 (voir app/fonts/OFL-*.txt).
// Playfair et DM Sans sont des polices « variables » : un seul fichier couvre toutes les graisses.
// Playfair italique sert aux mots en <em> des titres. DM Mono (rare) n'est pas préchargée.
const playfair = localFont({
  src: [
    { path: "./fonts/playfair-display-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/playfair-display-latin-wght-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const dmSans = localFont({
  src: [{ path: "./fonts/dm-sans-latin-wght-normal.woff2", weight: "100 1000", style: "normal" }],
  variable: "--font-dmsans",
  display: "swap",
});
const dmMono = localFont({
  src: [
    { path: "./fonts/dm-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-dmmono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kesselagritech.com"),
  title: "Kessel Agritech - Savoir et outils pour l'agriculture africaine",
  description:
    "Kessel accompagne les promoteurs de projets agricoles en Afrique : bibliothèque de guides, fiches techniques et business plans, comparateur de projets, et application de gestion de terrain.",
  keywords: [
    "agriculture",
    "agriculture africaine",
    "Afrique",
    "Cameroun",
    "gestion agricole",
    "promoteur",
    "technicien",
    "projet agricole",
  ],
  authors: [{ name: "Atine Mvom Philippe Andre" }],
  openGraph: {
    title: "Kessel Agritech - L'agriculture africaine mérite des outils à sa hauteur",
    description:
      "Guides, fiches techniques, business plans et comparateur de projets pour les promoteurs agricoles africains.",
    siteName: "Kessel Agritech",
    locale: "fr_CM",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${playfair.variable} ${dmSans.variable} ${dmMono.variable}`}>
      <body className="bg-white antialiased">
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
