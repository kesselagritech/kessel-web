"use client";

// components/candidature/ListeEditable.tsx — [candidatures-superviseurs v1]
// Liste de fiches à champs fixes (diplômes, expériences, réalisations, références).

import { Plus, Trash2 } from "lucide-react";
import { champCls } from "./ui";

export type ChampListe = {
  cle: string; label: string; placeholder?: string; large?: boolean; type?: "text" | "tel";
  choix?: { v: string; l: string }[];   // liste déroulante (barème de notation : niveau du diplôme, lien avec la spécialité)
};

export default function ListeEditable<T extends Record<string, string>>({
  valeur, onChange, champs, minimum = 0, maximum = 10, libelle,
}: {
  valeur: T[]; onChange: (v: T[]) => void; champs: ChampListe[]; minimum?: number; maximum?: number; libelle: string;
}) {
  const vide = () => Object.fromEntries(champs.map((c) => [c.cle, ""])) as T;
  const lignes = valeur.length >= minimum ? valeur : [...valeur, ...Array.from({ length: minimum - valeur.length }, vide)];

  const maj = (i: number, cle: string, v: string) =>
    onChange(lignes.map((l, j) => (j === i ? ({ ...l, [cle]: v } as T) : l)));

  return (
    <div className="space-y-4">
      {lignes.map((ligne, i) => (
        <div key={i} className="border border-neutral-mid rounded-xl p-4 bg-forest-xlight">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-forest-dark">{libelle} {i + 1}</p>
            {lignes.length > minimum && (
              <button type="button" onClick={() => onChange(lignes.filter((_, j) => j !== i))}
                className="text-brick hover:text-brick/80 p-1" aria-label={`Retirer ${libelle.toLowerCase()} ${i + 1}`}>
                <Trash2 size={16} />
              </button>
            )}
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {champs.map((c) => (
              <div key={c.cle} className={c.large ? "sm:col-span-2" : ""}>
                <label className="block text-xs font-medium text-ink-mid mb-1">{c.label}</label>
                {c.choix ? (
                  <select value={ligne[c.cle] ?? ""} onChange={(e) => maj(i, c.cle, e.target.value)} className={champCls}>
                    <option value="">Choisissez…</option>
                    {c.choix.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
                  </select>
                ) : c.large ? (
                  <textarea rows={2} maxLength={400} value={ligne[c.cle] ?? ""} placeholder={c.placeholder}
                    onChange={(e) => maj(i, c.cle, e.target.value)} className={champCls} />
                ) : (
                  <input type={c.type ?? "text"} maxLength={150} value={ligne[c.cle] ?? ""} placeholder={c.placeholder}
                    onChange={(e) => maj(i, c.cle, e.target.value)} className={champCls} />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
      {lignes.length < maximum && (
        <button type="button" onClick={() => onChange([...lignes, vide()])}
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-amber-dark">
          <Plus size={16} /> Ajouter {libelle.toLowerCase()}
        </button>
      )}
    </div>
  );
}

// Une fiche compte comme remplie si tous ses champs non facultatifs le sont
export function lignesRemplies<T extends Record<string, string>>(liste: T[], obligatoires: string[]): T[] {
  return liste.filter((l) => obligatoires.every((k) => (l[k] ?? "").trim().length > 0));
}
