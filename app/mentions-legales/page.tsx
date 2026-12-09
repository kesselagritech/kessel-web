"use client";
// app/mentions-legales/page.tsx — Mentions légales v2.0 — [legal-v2]

import Link from "next/link";
import { LegalShell, Section, P, A, Box, EditorBox, EDITOR } from "@/components/legal/LegalShell";

const MAIL = <A href={`mailto:${EDITOR.email}`}>{EDITOR.email}</A>;

export default function MentionsLegalesPage() {
  return (
    <LegalShell
      title="Mentions"
      accent="légales."
      meta="Version 2.2 · 27 novembre 2026"
      footerNote="Dernière mise à jour : 27 novembre 2026"
    >
      <Section title="1. Éditeur">
        <P>
          Le site <strong>kesselagritech.com</strong> et l&apos;application mobile <strong>Kessel</strong> sont édités par :
        </P>
        <EditorBox />
        <P last>Directeur de la publication : {EDITOR.owner}.</P>
      </Section>

      <Section title="2. Hébergement">
        <Box>
          <p className="text-forest-dark">
            <strong>Vercel Inc.</strong> — hébergement du site
          </p>
          <p className="text-ink-mid">340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis · vercel.com</p>
        </Box>
        <Box>
          <p className="text-forest-dark">
            <strong>Supabase Inc.</strong> — base de données, comptes et fichiers
          </p>
          <p className="text-ink-mid">Serveurs situés aux États-Unis (Oregon) · supabase.com</p>
        </Box>
        <P last>
          Jusqu&apos;au 25 novembre 2026, les paiements de la bibliothèque étaient traités par <strong>NOKASH</strong>, au Cameroun ; la bibliothèque est gratuite depuis. La liste complète de nos
          prestataires figure dans la{" "}
          <Link href="/confidentialite" className="text-amber-dark hover:underline">Politique de confidentialité</Link>.
        </P>
      </Section>

      <Section title="3. Propriété intellectuelle">
        <P last>
          L&apos;ensemble des contenus du site et de l&apos;application (textes, documents de la bibliothèque, images, logos,
          icônes, logiciels, bases de données) est protégé par le droit d&apos;auteur et le droit des marques, notamment la loi
          camerounaise n° 2000/011 du 19 décembre 2000 relative au droit d&apos;auteur et aux droits voisins. Toute reproduction ou
          exploitation non autorisée est interdite.
        </P>
      </Section>

      <Section title="4. Conditions applicables">
        <P last>
          L&apos;utilisation du Service est régie par les{" "}
          <Link href="/cgu" className="text-amber-dark hover:underline">Conditions générales d&apos;utilisation</Link>, les achats faits
          avant le 25 novembre 2026 par les <Link href="/cgv" className="text-amber-dark hover:underline">Conditions générales de vente</Link>, et le traitement des
          données par la{" "}
          <Link href="/confidentialite" className="text-amber-dark hover:underline">Politique de confidentialité</Link>.
        </P>
      </Section>

      <Section title="5. Responsabilité">
        <P last>
          Kessel Agritech veille à l&apos;exactitude des informations publiées, sans pouvoir garantir leur exhaustivité ni leur
          actualité permanente. Les contenus sont éducatifs et ne remplacent pas l&apos;avis d&apos;un professionnel.
        </P>
      </Section>

      <Section title="6. Contact">
        <P last>Pour toute question : {MAIL}.</P>
      </Section>
    </LegalShell>
  );
}
