"use client";

// components/candidature/Pieces.tsx — [candidatures-superviseurs v1]
// Dépôt et retrait d'une catégorie de pièces dans l'espace privé « candidatures ».

import { useRef, useState } from "react";
import { FileUp, Trash2, FileCheck2, Loader2 } from "lucide-react";
import { envoyerPiece, supprimerPiece, type Piece, type TypePiece } from "@/lib/candidature";

export default function Pieces({
  candidatureId, userId, type, titre, aide, pieces, maximum = 1, onChange, accept = "application/pdf,image/jpeg,image/png,image/webp",
}: {
  candidatureId: string; userId: string; type: TypePiece; titre: string; aide?: string;
  pieces: Piece[]; maximum?: number; onChange: () => void; accept?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const miennes = pieces.filter((p) => p.type === type);

  async function choisir(fichiers: FileList | null) {
    if (!fichiers?.length) return;
    setErreur(null);
    setEnvoi(true);
    const place = maximum - miennes.length;
    for (const f of Array.from(fichiers).slice(0, Math.max(place, 0))) {
      const e = await envoyerPiece(candidatureId, userId, type, f);
      if (e) { setErreur(e); break; }
    }
    setEnvoi(false);
    if (input.current) input.current.value = "";
    onChange();
  }

  async function retirer(p: Piece) {
    setErreur(null);
    const e = await supprimerPiece(p);
    if (e) setErreur(e);
    onChange();
  }

  return (
    <div className="border border-neutral-mid rounded-xl p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-forest-dark">{titre}</p>
          {aide && <p className="text-xs text-ink-light mt-0.5">{aide}</p>}
        </div>
        {miennes.length < maximum && (
          <button type="button" disabled={envoi} onClick={() => input.current?.click()}
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-forest-light text-forest text-xs font-semibold hover:bg-forest hover:text-white transition-colors disabled:opacity-50">
            {envoi ? <Loader2 size={14} className="animate-spin" /> : <FileUp size={14} />} Ajouter
          </button>
        )}
      </div>
      <input ref={input} type="file" accept={accept} multiple={maximum > 1} className="hidden"
        onChange={(e) => choisir(e.target.files)} />
      {miennes.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {miennes.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-2 text-sm bg-neutral rounded-lg px-3 py-2">
              <span className="flex items-center gap-2 min-w-0 text-ink-mid">
                <FileCheck2 size={15} className="text-forest shrink-0" />
                <span className="truncate">{p.nom_fichier ?? "Fichier"}</span>
              </span>
              <button type="button" onClick={() => retirer(p)} className="text-brick p-1" aria-label="Retirer ce fichier">
                <Trash2 size={15} />
              </button>
            </li>
          ))}
        </ul>
      )}
      {erreur && <p className="text-xs text-brick mt-2">{erreur}</p>}
    </div>
  );
}
