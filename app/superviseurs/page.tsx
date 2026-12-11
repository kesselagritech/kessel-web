// app/superviseurs/page.tsx — [candidatures-superviseurs v1]
import type { Metadata } from "next";
import Link from "next/link";
import { FileText, UserCheck, GraduationCap, ClipboardCheck, ShieldCheck, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroRecrutement from "@/components/candidature/HeroRecrutement";

export const metadata: Metadata = {
  title: "Devenir Superviseur Kessel - Candidature seniors et juniors",
  description:
    "Rejoignez le catalogue des Superviseurs Kessel : experts agricoles indépendants qui étudient, encadrent et suivent les projets des promoteurs au Cameroun.",
};

const ETAPES = [
  { t: "Dossier en ligne", d: "Depuis votre compte Kessel, enregistrable en brouillon." },
  { t: "Vérification", d: "Diplômes, références et réalisations, sous 7 jours." },
  { t: "Épreuve", d: "Test en ligne, puis étude de cas (senior) ; test en ligne (junior)." },
  { t: "Entretien", d: "Un échange avec l'équipe Kessel." },
  { t: "Décision", d: "Affichée sur votre page de candidature, motif compris." },
  { t: "Finalisation", d: "Contrat accepté en ligne et pièces envoyées sous 30 jours." },
];

export default function SuperviseursPage() {
  return (
    <>
      <Navbar />
      <HeroRecrutement>
          <p className="text-amber-400 font-semibold text-sm uppercase tracking-wider mb-3">Recrutement</p>
          <h1 className="text-4xl md:text-5xl font-semibold text-white mb-6" style={{ fontFamily: "var(--serif)" }}>
            Devenir <em className="text-amber-light">Superviseur Kessel</em>
          </h1>
          <p className="text-lg text-white/80 max-w-2xl">
            Les Superviseurs sont des experts agricoles indépendants. Ils étudient les projets des promoteurs, les encadrent
            sur le terrain et rendent compte de chaque dépense dans l&apos;application Kessel.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href="#choisir" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-400 text-forest-dark text-sm font-semibold hover:bg-amber-light">
              Candidater <ArrowRight size={16} />
            </a>
            <Link href="/superviseurs/ma-candidature" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/40 text-white text-sm font-semibold hover:bg-white/10">
              <ClipboardCheck size={16} /> Suivre ma candidature
            </Link>
          </div>
      </HeroRecrutement>

      <section id="choisir" className="py-16 bg-neutral scroll-mt-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-sm p-7 flex flex-col">
              <UserCheck className="text-forest mb-4" size={32} />
              <h2 className="text-2xl font-semibold text-forest-dark mb-3" style={{ fontFamily: "var(--serif)" }}>Superviseur senior</h2>
              <p className="text-ink-mid text-sm mb-4">
                Vous avez déjà mené des projets vous-même, avec des résultats chiffrés et des personnes capables de les confirmer.
                Vous recevez les cahiers des charges des promoteurs et vous les accompagnez.
              </p>
              <ul className="text-sm text-ink-mid space-y-1.5 mb-6">
                <li>• Expérience de terrain, 3 réalisations vérifiables, 3 références</li>
                <li>• Épreuve : un test en ligne de 20 questions (30 minutes), puis, s&apos;il est réussi, une étude de cas à rendre en 72 heures</li>
                <li>• Comptez 30 à 40 minutes pour le dossier</li>
              </ul>
              <Link href="/superviseurs/candidater/senior" className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-forest text-white text-sm font-semibold hover:bg-forest-dark">
                Candidater comme senior <ArrowRight size={16} />
              </Link>
            </div>
            <div className="bg-white rounded-2xl shadow-sm p-7 flex flex-col">
              <GraduationCap className="text-amber-dark mb-4" size={32} />
              <h2 className="text-2xl font-semibold text-forest-dark mb-3" style={{ fontFamily: "var(--serif)" }}>Superviseur junior</h2>
              <p className="text-ink-mid text-sm mb-4">
                Vous sortez de formation agricole et voulez apprendre sur le terrain. Une fois validé, vous entrez dans
                l&apos;annuaire interne des juniors de Kessel. Quand un Superviseur senior a besoin d&apos;un junior pour une
                mission, c&apos;est Kessel qui vous met en relation.
              </p>
              <ul className="text-sm text-ink-mid space-y-1.5 mb-6">
                <li>• Un diplôme agricole et sa copie</li>
                <li>• Épreuve : un test en ligne de 20 questions, 30 minutes</li>
                <li>• Comptez 15 minutes pour le dossier</li>
              </ul>
              <Link href="/superviseurs/candidater/junior" className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-dark text-white text-sm font-semibold hover:bg-forest">
                Candidater comme junior <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="mt-10 bg-white rounded-2xl shadow-sm p-7">
            <div className="flex items-start gap-4">
              <FileText className="text-forest shrink-0 mt-1" size={26} />
              <div>
                <h2 className="text-xl font-semibold text-forest-dark mb-2" style={{ fontFamily: "var(--serif)" }}>Lisez le contrat avant de candidater</h2>
                <p className="text-sm text-ink-mid mb-4">
                  Il fixe les règles communes aux seniors et aux juniors : statut d&apos;indépendant, argent du promoteur,
                  non-contournement, confidentialité, suivi de la qualité. Vous ne l&apos;acceptez qu&apos;une fois retenu.
                </p>
                <Link href="/superviseurs/contrat" className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-amber-dark">
                  Lire le contrat-cadre <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-forest-dark mt-14 mb-6" style={{ fontFamily: "var(--serif)" }}>Le parcours</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ETAPES.map((e, i) => (
              <li key={e.t} className="bg-white rounded-xl p-5 shadow-sm">
                <span className="text-xs font-semibold text-amber-dark" style={{ fontFamily: "var(--mono)" }}>ÉTAPE {i + 1}</span>
                <p className="font-semibold text-forest-dark mt-1">{e.t}</p>
                <p className="text-sm text-ink-light mt-1">{e.d}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Link href="/superviseurs/ma-candidature" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-forest text-forest text-sm font-semibold hover:bg-forest-light">
              <ClipboardCheck size={16} /> Suivre ma candidature
            </Link>
            <p className="text-xs text-ink-light flex items-center gap-1.5">
              <ShieldCheck size={14} /> Vos pièces sont rangées dans un espace privé, consulté par Kessel seul.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
