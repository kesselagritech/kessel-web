// app/superviseurs/contrat/page.tsx — [candidatures-superviseurs v1]
import type { Metadata } from "next";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Download, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroRecrutement from "@/components/candidature/HeroRecrutement";
import { CONTRAT_MARKDOWN, CONTRAT_PDF, CONTRAT_VERSION } from "@/lib/contratSuperviseurs";

export const metadata: Metadata = {
  title: "Contrat-cadre des Superviseurs Kessel",
  description: "Règles communes aux Superviseurs seniors et juniors du catalogue Kessel.",
};

export default function ContratPage() {
  return (
    <>
      <Navbar />
      <HeroRecrutement largeur="max-w-3xl">
          <Link href="/superviseurs" className="inline-flex items-center gap-2 text-white/75 hover:text-white text-sm mb-6">
            <ArrowLeft size={16} /> Devenir Superviseur
          </Link>
          <p className="text-amber-400 font-semibold text-sm uppercase tracking-wider mb-3">Superviseurs Kessel</p>
          <h1 className="text-3xl md:text-4xl font-semibold text-white mb-3" style={{ fontFamily: "var(--serif)" }}>
            Contrat-cadre de collaboration
          </h1>
          <p className="text-white/60 text-sm" style={{ fontFamily: "var(--mono)" }}>
            Réf. KSSL-REC-03 · Version {CONTRAT_VERSION} · Décembre 2026
          </p>
          <a href={CONTRAT_PDF} download className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-forest text-sm font-semibold hover:bg-forest-light">
            <Download size={16} /> Télécharger en PDF
          </a>
      </HeroRecrutement>
      <section className="py-12 bg-white">
        <article className="prose-kessel max-w-3xl mx-auto px-6" style={{ userSelect: "text", WebkitUserSelect: "text" }}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{CONTRAT_MARKDOWN}</ReactMarkdown>
        </article>
      </section>
      <Footer />
    </>
  );
}
