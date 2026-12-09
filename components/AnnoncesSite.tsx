"use client";

// components/AnnoncesSite.tsx — Annonces Kessel affichées à la connexion (comptes du site) — [annonces v1]
// CGU section 14 : les comptes du site sont prévenus des changements importants par un message
// affiché à leur prochaine connexion. Le clic « J'ai compris » est enregistré (preuve).
import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";

type Annonce = {
  id: string;
  categorie: string;
  titre_fr: string;
  corps_fr: string;
  titre_en: string;
  corps_en: string;
  lien: string | null;
};

export function AnnoncesSite() {
  const { user } = useAuth();
  const pathname = usePathname() ?? "";
  const [file, setFile] = useState<Annonce[]>([]);
  const [envoi, setEnvoi] = useState(false);

  const en = /(^|\/)en(\/|$)/.test(pathname);

  useEffect(() => {
    if (!user) {
      setFile([]);
      return;
    }
    let annule = false;
    supabase.rpc("annonces_site_a_voir").then(({ data, error }) => {
      if (annule || error || !Array.isArray(data)) return;
      setFile(data as Annonce[]);
    });
    return () => {
      annule = true;
    };
  }, [user]);

  const marquerVue = useCallback(async (a: Annonce) => {
    setEnvoi(true);
    // Même en cas d'échec réseau, on retire l'annonce de l'écran ; elle réapparaîtra à la prochaine visite.
    await supabase.rpc("annonce_site_marquer_vue", { p_id: a.id });
    setFile((f) => f.filter((x) => x.id !== a.id));
    setEnvoi(false);
  }, []);

  const a = file[0];
  if (!user || !a) return null;

  const titre = en ? a.titre_en : a.titre_fr;
  const corps = en ? a.corps_en : a.corps_fr;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-ink/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="annonce-titre"
        className="w-full max-w-md rounded-2xl bg-white shadow-xl border border-neutral-mid p-6"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-dark mb-2">
          {en ? "Announcement" : "Annonce"}
          {file.length > 1 ? ` · 1/${file.length}` : ""}
        </p>
        <h2 id="annonce-titre" className="text-xl font-semibold text-forest-dark mb-2" style={{ fontFamily: "var(--serif)" }}>
          {titre}
        </h2>
        <p className="text-ink-mid text-sm leading-relaxed mb-5">{corps}</p>
        <div className="flex flex-wrap gap-3 justify-end">
          {a.lien && (
            <a
              href={a.lien}
              onClick={() => void marquerVue(a)}
              className="px-4 py-2 rounded-lg border border-forest text-forest text-sm font-medium hover:bg-forest-light"
            >
              {en ? "Read" : "Lire"}
            </a>
          )}
          <button
            type="button"
            disabled={envoi}
            onClick={() => void marquerVue(a)}
            className="px-4 py-2 rounded-lg bg-forest text-white text-sm font-medium hover:bg-forest-dark disabled:opacity-60"
          >
            {en ? "Got it" : "J'ai compris"}
          </button>
        </div>
      </div>
    </div>
  );
}
