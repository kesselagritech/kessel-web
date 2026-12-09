import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Analytics } from "@vercel/analytics/next";

// Polices de la charte (KA-11 / KA-20), servies par le site lui-même : plus rapide,
// et aucune requête vers Google depuis le navigateur du visiteur.
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dmsans",
  display: "swap",
});
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dmmono",
  display: "swap",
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
