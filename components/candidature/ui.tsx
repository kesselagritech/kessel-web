"use client";

// components/candidature/ui.tsx — [candidatures-superviseurs v1]
// Briques d'interface communes aux pages de candidature (charte Kessel).

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LogIn, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroRecrutement from "./HeroRecrutement";
import { useAuth } from "@/contexts/AuthContext";
import { authHref } from "@/lib/authHref";

export const champCls =
  "w-full px-4 py-3 rounded-xl border border-neutral-mid bg-white text-sm text-ink focus:border-forest focus:ring-2 focus:ring-forest/20 outline-none transition-all disabled:bg-neutral disabled:text-ink-light";

export function Gabarit({ surtitre, titre, intro, children }: {
  surtitre: string; titre: ReactNode; intro?: ReactNode; children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <HeroRecrutement largeur="max-w-4xl">
        <p className="text-amber-400 font-semibold text-sm uppercase tracking-wider mb-3">{surtitre}</p>
        <h1 className="text-3xl md:text-4xl font-semibold text-white mb-4" style={{ fontFamily: "var(--serif)" }}>{titre}</h1>
        {intro && <div className="text-white/80 max-w-2xl">{intro}</div>}
      </HeroRecrutement>
      <section className="py-12 md:py-16 bg-neutral min-h-[50vh]">
        <div className="max-w-4xl mx-auto px-4 md:px-6">{children}</div>
      </section>
      <Footer />
    </>
  );
}

export function Carte({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`bg-white rounded-2xl shadow-sm p-5 md:p-8 ${className}`}>{children}</div>;
}

export function TitreSection({ children, sous }: { children: ReactNode; sous?: ReactNode }) {
  return (
    <div className="mb-6">
      <h2 className="text-xl md:text-2xl font-semibold text-forest-dark" style={{ fontFamily: "var(--serif)" }}>{children}</h2>
      {sous && <p className="text-sm text-ink-light mt-1.5">{sous}</p>}
    </div>
  );
}

export function Champ({ label, aide, requis, children }: { label: string; aide?: ReactNode; requis?: boolean; children: ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-forest-dark mb-1.5">
        {label}{requis && <span className="text-brick"> *</span>}
      </label>
      {children}
      {aide && <p className="text-xs text-ink-light mt-1.5">{aide}</p>}
    </div>
  );
}

export function Encart({ ton = "info", titre, children }: { ton?: "info" | "alerte" | "succes"; titre?: string; children: ReactNode }) {
  const styles = {
    info: "bg-forest-light border-forest text-ink-mid",
    alerte: "bg-brick-light border-brick text-ink-mid",
    succes: "bg-amber-light border-amber text-ink-mid",
  }[ton];
  return (
    <div className={`border-l-4 rounded-r-xl p-4 text-sm ${styles}`}>
      {titre && <p className="font-semibold text-forest-dark mb-1">{titre}</p>}
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}

export function Puces({ options, valeur, onChange, multiple = false }: {
  options: { v: string; l: string }[]; valeur: string | string[] | null; onChange: (v: string | string[]) => void; multiple?: boolean;
}) {
  const choisis = Array.isArray(valeur) ? valeur : valeur ? [valeur] : [];
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const actif = choisis.includes(o.v);
        return (
          <button
            key={o.v}
            type="button"
            aria-pressed={actif}
            onClick={() => {
              if (!multiple) return onChange(o.v);
              onChange(actif ? choisis.filter((x) => x !== o.v) : [...choisis, o.v]);
            }}
            className={`px-3.5 py-2 rounded-full text-sm border transition-colors ${
              actif ? "bg-forest text-white border-forest" : "bg-white text-ink-mid border-neutral-mid hover:border-forest"
            }`}
          >
            {o.l}
          </button>
        );
      })}
    </div>
  );
}

export function Bouton({ children, onClick, type = "button", variante = "principal", disabled, chargement }: {
  children: ReactNode; onClick?: () => void; type?: "button" | "submit"; variante?: "principal" | "secondaire" | "ambre";
  disabled?: boolean; chargement?: boolean;
}) {
  const v = {
    principal: "bg-forest text-white hover:bg-forest-dark",
    secondaire: "bg-white text-forest border border-forest hover:bg-forest-light",
    ambre: "bg-amber-dark text-white hover:bg-forest",
  }[variante];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || chargement}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${v}`}
    >
      {chargement && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  );
}

export function Chargement() {
  return (
    <div className="flex items-center justify-center gap-2 py-16 text-ink-light text-sm">
      <Loader2 size={18} className="animate-spin" /> Chargement…
    </div>
  );
}

// Affiche les enfants seulement pour un visiteur connecté ; sinon, invite à se connecter.
export function GardeConnexion({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  if (loading) return <Chargement />;
  if (!user) {
    return (
      <Carte className="text-center">
        <LogIn size={32} className="mx-auto text-forest mb-3" />
        <p className="text-forest-dark font-semibold mb-2">Connectez-vous pour continuer</p>
        <p className="text-sm text-ink-light mb-6 max-w-md mx-auto">
          La candidature se fait depuis votre compte Kessel : vous pouvez l&apos;enregistrer en brouillon et suivre son avancement.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href={authHref(pathname)} className="px-6 py-3 rounded-xl bg-forest text-white text-sm font-semibold">Se connecter</Link>
          <Link href={authHref(pathname, { mode: "register" })} className="px-6 py-3 rounded-xl border border-forest text-forest text-sm font-semibold">Créer un compte</Link>
        </div>
      </Carte>
    );
  }
  return <>{children}</>;
}
