"use client";

// components/candidature/EtudeDeCas.tsx — [candidatures-superviseurs v1]
// Étude de cas des seniors : réponse par un CDCT à 7 rubriques ou par un refus motivé.
// [etude-relance v1] Après un refus, Kessel peut relancer une fois (48 h) en imposant :
//   « detailler » → refus détaillé (100 caractères au moins) ; « ajuster » → CDCT rendant le projet viable.

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Send, Timer } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { chargerMaCandidature, messageErreur, notifierKessel, type Candidature } from "@/lib/candidature";
import { Bouton, Carte, Champ, Chargement, Encart, Puces, TitreSection, champCls } from "./ui";

type Enonce = {
  ref: string; titre: string; lecteur: string; categories: string[]; cdcf: string; ouverte_at: string; envoyee_at: string | null;
  premiere_reponse: { decision?: string; refus?: string } | null;
  relance_type: "detailler" | "ajuster" | null; relance_message: string | null;
  relance_at: string | null; relance_envoyee_at: string | null; relance_heures: number | null;
};
type Phase = { nom: string; categorie: string; duree: string; budget: string; description: string };
type Reponse = {
  decision: "cdct" | "refus" | "";
  budget: string; revenu: string; marge: string; justification: string;
  debut: string; fin: string; frequence: string;
  phases: Phase[]; honoraires: string; paiement: string; notes: string; refus: string;
};

const VIDE: Reponse = {
  decision: "", budget: "", revenu: "", marge: "", justification: "", debut: "", fin: "", frequence: "",
  phases: [{ nom: "", categorie: "", duree: "", budget: "", description: "" }], honoraires: "", paiement: "", notes: "", refus: "",
};

const nombre = (s: string) => Number(s.replace(/\s/g, "")) || 0;

export default function EtudeDeCas() {
  const router = useRouter();
  const [cand, setCand] = useState<Candidature | null>(null);
  const [enonce, setEnonce] = useState<Enonce | null>(null);
  const [chargement, setChargement] = useState(true);
  const [r, setR] = useState<Reponse>(VIDE);
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const [maintenant, setMaintenant] = useState(() => Date.now());
  // Brouillon local distinct pour la relance (la 1re réponse est déjà envoyée)
  const cleBrouillon = cand?.etude_cas_relance_at && !cand?.etude_cas_relance_envoyee_at ? "kessel-etude-relance" : "kessel-etude";

  useEffect(() => {
    (async () => {
      const c = await chargerMaCandidature();
      setCand(c);
      const relanceOuverte = !!c?.etude_cas_relance_at && !c?.etude_cas_relance_envoyee_at;
      if (c?.type === "senior" && c.statut === "epreuve" && c.etude_cas_ouverte_at && (!c.etude_cas_envoyee_at || relanceOuverte)) {
        const { data, error } = await supabase.rpc("etude_cas_enonce", { p_candidature: c.id });
        if (error) setErreur(messageErreur(error));
        else setEnonce(data as Enonce);
        const decisionImposee = relanceOuverte ? (c.etude_cas_relance_type === "ajuster" ? "cdct" : "refus") : null;
        try {
          const s = localStorage.getItem(`${relanceOuverte ? "kessel-etude-relance" : "kessel-etude"}-${c.id}`);
          const base = s ? { ...VIDE, ...(JSON.parse(s) as Partial<Reponse>) } : VIDE;
          setR(decisionImposee ? { ...base, decision: decisionImposee } : base);
        } catch {
          if (decisionImposee) setR({ ...VIDE, decision: decisionImposee });
        }
      }
      setChargement(false);
    })();
    const t = setInterval(() => setMaintenant(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);

  function maj(patch: Partial<Reponse>) {
    setR((x) => {
      const nv = { ...x, ...patch };
      try { if (cand) localStorage.setItem(`${cleBrouillon}-${cand.id}`, JSON.stringify(nv)); } catch { /* rien */ }
      return nv;
    });
  }
  const majPhase = (i: number, patch: Partial<Phase>) => maj({ phases: r.phases.map((p, j) => (j === i ? { ...p, ...patch } : p)) });

  const totaux = useMemo(() => ({
    duree: r.phases.reduce((s, p) => s + nombre(p.duree), 0),
    budget: r.phases.reduce((s, p) => s + nombre(p.budget), 0),
  }), [r.phases]);

  const relance = !!enonce?.relance_at && !enonce?.relance_envoyee_at;
  const minRefus = relance ? 100 : 50;

  async function envoyer() {
    if (!cand) return;
    setErreur(null);
    if (r.decision === "cdct") {
      if (!r.budget || !r.justification.trim() || !r.debut || !r.fin || !r.frequence || !r.honoraires || !r.notes.trim())
        return setErreur("Complétez les rubriques obligatoires (budget, justification, dates, fréquence, honoraires, notes techniques).");
      if (r.fin <= r.debut) return setErreur("La date de fin doit venir après la date de début.");
      if (!r.phases.some((p) => p.nom.trim() && p.categorie)) return setErreur("Ajoutez au moins une phase avec un nom et une catégorie.");
    } else if (r.decision === "refus") {
      if (r.refus.trim().length < minRefus) return setErreur(`Motivez votre refus (${minRefus} caractères au moins) et dites ce que le client devrait changer.`);
    } else return setErreur("Choisissez votre réponse : CDCT ou refus motivé.");

    const contenu = r.decision === "refus" ? { decision: "refus", refus: r.refus } : { ...r, refus: undefined, totaux };
    setEnvoi(true);
    const { error } = await supabase.rpc(relance ? "etude_cas_relance_envoyer" : "etude_cas_envoyer", { p_candidature: cand.id, p_reponse: contenu });
    setEnvoi(false);
    if (error) return setErreur(messageErreur(error));
    try { localStorage.removeItem(`${cleBrouillon}-${cand.id}`); } catch { /* rien */ }
    await notifierKessel(relance ? "etude_relance" : "etude_cas");
    router.push("/superviseurs/ma-candidature");
  }

  if (chargement) return <Chargement />;
  if (!cand || !enonce) {
    return (
      <Carte className="text-center">
        <p className="text-sm text-ink-mid mb-4">{erreur ?? "L'étude de cas n'est pas ouverte pour votre candidature, ou elle a déjà été rendue."}</p>
        <Link href="/superviseurs/ma-candidature" className="text-forest font-semibold text-sm">Retour à ma candidature</Link>
      </Carte>
    );
  }

  const delaiH = relance ? (enonce.relance_heures ?? 48) : 72;
  const echeance = new Date(relance ? enonce.relance_at! : enonce.ouverte_at).getTime() + delaiH * 3600 * 1000;
  const heures = Math.max(0, Math.floor((echeance - maintenant) / 3600000));

  return (
    <div className="space-y-6">
      <div className={`rounded-xl px-5 py-3 flex items-center gap-2 text-sm font-semibold ${heures < 6 ? "bg-brick-light text-brick" : "bg-forest-light text-forest-dark"}`}>
        <Timer size={16} /> {echeance > maintenant ? `Environ ${heures} h restantes` : `Délai de ${delaiH} heures dépassé : votre réponse sera notée comme rendue en retard.`}
      </div>

      <Carte>
        <p className="text-xs uppercase tracking-wider text-amber-dark font-semibold mb-1">{enonce.ref} · {enonce.titre}</p>
        <TitreSection sous={enonce.lecteur}>Le cahier des charges reçu</TitreSection>
        <div className="whitespace-pre-line text-sm text-ink-mid bg-neutral rounded-xl p-4 leading-relaxed">{enonce.cdcf}</div>
        <p className="text-xs text-ink-light mt-3">
          Comme dans l&apos;application, ce que le client a déclaré sur lui-même et son projet ne se modifie pas. Si quelque chose ne vous convient pas, dites-le dans vos notes techniques.
        </p>
      </Carte>

      {relance ? (
        <>
          <Encart titre={enonce.relance_type === "ajuster" ? "Kessel vous demande d'ajuster le projet" : "Kessel vous demande de détailler votre refus"}>
            <p>
              {enonce.relance_type === "ajuster"
                ? "Imaginez que le client vous donne son accord pour réorganiser le projet selon des attentes réalistes. Rédigez un CDCT avec les ajustements qui rendent le projet viable : budget, revenu, marge, calendrier et phases cohérents entre eux."
                : "Précisez vos motifs : les chiffres du client que vous contestez (avec le chiffre que vous retenez), les risques techniques, et ce que le client devrait changer précisément pour que vous acceptiez."}
            </p>
            {enonce.relance_message && <p className="whitespace-pre-line mt-2">{enonce.relance_message}</p>}
          </Encart>
          {enonce.premiere_reponse?.refus && (
            <Carte>
              <TitreSection sous="Pour mémoire ; elle n'est plus modifiable.">Votre première réponse (refus)</TitreSection>
              <p className="whitespace-pre-line text-sm text-ink-mid bg-neutral rounded-xl p-4">{enonce.premiere_reponse.refus}</p>
            </Carte>
          )}
        </>
      ) : (
        <Carte>
          <TitreSection>Votre réponse</TitreSection>
          <Puces options={[{ v: "cdct", l: "J'accepte, éventuellement modifié : je rédige un CDCT" }, { v: "refus", l: "Je refuse tel quel : refus motivé" }]}
            valeur={r.decision || null} onChange={(v) => maj({ decision: v as "cdct" | "refus" })} />
        </Carte>
      )}

      {r.decision === "refus" && (
        <Carte>
          <Champ label={relance ? `Vos motifs détaillés (${minRefus} caractères au moins)` : "Pourquoi refusez-vous ce projet, et que devrait changer le client pour que vous l'acceptiez ?"} requis>
            <textarea rows={8} maxLength={4000} className={champCls} value={r.refus} onChange={(e) => maj({ refus: e.target.value })} />
          </Champ>
        </Carte>
      )}

      {r.decision === "cdct" && (
        <>
          <Carte>
            <TitreSection sous="Justifiez chaque écart avec le chiffre du client.">2. Économie ajustée</TitreSection>
            <div className="grid sm:grid-cols-3 gap-4 mb-4">
              <Champ label="Budget ajusté (FCFA)" requis><input inputMode="numeric" className={champCls} value={r.budget} onChange={(e) => maj({ budget: e.target.value })} /></Champ>
              <Champ label="Revenu prévisionnel (FCFA)"><input inputMode="numeric" className={champCls} value={r.revenu} onChange={(e) => maj({ revenu: e.target.value })} /></Champ>
              <Champ label="Marge nette (FCFA)"><input className={champCls} value={r.marge} onChange={(e) => maj({ marge: e.target.value })} /></Champ>
            </div>
            <Champ label="Justification des écarts" requis><textarea rows={4} maxLength={3000} className={champCls} value={r.justification} onChange={(e) => maj({ justification: e.target.value })} /></Champ>
          </Carte>

          <Carte>
            <TitreSection>3. Calendrier et 4. Encadrement</TitreSection>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <Champ label="Date de début" requis><input type="date" className={champCls} value={r.debut} onChange={(e) => maj({ debut: e.target.value })} /></Champ>
              <Champ label="Date de fin" requis><input type="date" className={champCls} value={r.fin} onChange={(e) => maj({ fin: e.target.value })} /></Champ>
            </div>
            <Champ label="Fréquence de suivi recommandée" requis aide="Présence, expérience et ressources sont celles déclarées par le client : seule la fréquence est à votre appréciation.">
              <Puces options={[{ v: "hebdomadaire", l: "Hebdomadaire" }, { v: "bimensuelle", l: "Bimensuelle" }, { v: "mensuelle", l: "Mensuelle" }, { v: "a_la_demande", l: "À la demande" }]}
                valeur={r.frequence || null} onChange={(v) => maj({ frequence: v as string })} />
            </Champ>
          </Carte>

          <Carte>
            <TitreSection sous="Au moins une phase. Les durées et budgets s'additionnent.">5. Phases d&apos;exécution</TitreSection>
            <div className="space-y-4">
              {r.phases.map((p, i) => (
                <div key={i} className="border border-neutral-mid rounded-xl p-4 bg-forest-xlight">
                  <div className="flex justify-between mb-3">
                    <p className="text-sm font-semibold text-forest-dark">Phase {i + 1}</p>
                    {r.phases.length > 1 && <button type="button" onClick={() => maj({ phases: r.phases.filter((_, j) => j !== i) })} className="text-brick" aria-label="Retirer la phase"><Trash2 size={16} /></button>}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input className={champCls} maxLength={80} placeholder="Nom (80 caractères au plus)" value={p.nom} onChange={(e) => majPhase(i, { nom: e.target.value })} />
                    <select className={champCls} value={p.categorie} onChange={(e) => majPhase(i, { categorie: e.target.value })}>
                      <option value="">Catégorie…</option>
                      {enonce.categories.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <input inputMode="numeric" className={champCls} placeholder="Durée (jours)" value={p.duree} onChange={(e) => majPhase(i, { duree: e.target.value })} />
                    <input inputMode="numeric" className={champCls} placeholder="Budget indicatif (FCFA)" value={p.budget} onChange={(e) => majPhase(i, { budget: e.target.value })} />
                    <textarea rows={2} maxLength={300} className={`${champCls} sm:col-span-2`} placeholder="Description (300 caractères au plus)" value={p.description} onChange={(e) => majPhase(i, { description: e.target.value })} />
                  </div>
                </div>
              ))}
              {r.phases.length < 7 && (
                <button type="button" onClick={() => maj({ phases: [...r.phases, { nom: "", categorie: "", duree: "", budget: "", description: "" }] })}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-forest"><Plus size={16} /> Ajouter une phase</button>
              )}
              <p className="text-sm text-ink-mid">Total : <strong>{totaux.duree} jours</strong> · <strong>{totaux.budget.toLocaleString("fr-FR")} FCFA</strong></p>
            </div>
          </Carte>

          <Carte>
            <TitreSection>6. Honoraires et 7. Notes techniques</TitreSection>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <Champ label="Honoraires du Superviseur (FCFA)" requis><input inputMode="numeric" className={champCls} value={r.honoraires} onChange={(e) => maj({ honoraires: e.target.value })} /></Champ>
              <Champ label="Conditions de paiement (échéancier)"><input className={champCls} maxLength={300} value={r.paiement} onChange={(e) => maj({ paiement: e.target.value })} /></Champ>
            </div>
            <Champ label="Notes techniques" requis aide="Recommandations, points de vigilance, matériel préconisé. Écrivez pour un non-spécialiste.">
              <textarea rows={8} maxLength={5000} className={champCls} value={r.notes} onChange={(e) => maj({ notes: e.target.value })} />
            </Champ>
          </Carte>
        </>
      )}

      {erreur && <Encart ton="alerte">{erreur}</Encart>}
      {r.decision && (
        <Carte className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-ink-mid">Votre réponse est gardée sur cet appareil jusqu&apos;à l&apos;envoi. Une fois envoyée, elle ne peut plus être modifiée.</p>
          <Bouton variante="ambre" onClick={envoyer} chargement={envoi}><Send size={16} /> Envoyer ma réponse</Bouton>
        </Carte>
      )}
    </div>
  );
}
