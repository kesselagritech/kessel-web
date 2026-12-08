// app/superviseurs/candidater/layout.tsx — [candidatures-memoire v2]
// Page jamais gardée en cache par le navigateur : après un plantage de Chrome (mémoire du téléphone),
// la page rechargée est toujours la dernière version, pas une copie ancienne.
export const dynamic = "force-dynamic";

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
