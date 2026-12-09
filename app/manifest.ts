import type { MetadataRoute } from "next";

// Manifeste du site : icone de raccourci Android = tuile d'application (KA-12 v1.2).
// display "browser" : le raccourci s'ouvre dans le navigateur, comme aujourd'hui.
// La tuile sert aussi d'icone "maskable" : l'hexagone reste dans la zone sure (80 %).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kessel Agritech",
    short_name: "Kessel",
    description: "Savoir et outils pour l'agriculture africaine",
    start_url: "/",
    display: "browser",
    background_color: "#1A3D25",
    theme_color: "#1A3D25",
    icons: [
      { src: "/brand/KA_tuile_app_192px.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/KA_tuile_app_512px.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/brand/KA_tuile_app_512px.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
