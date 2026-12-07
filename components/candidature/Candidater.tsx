"use client";

// components/candidature/Candidater.tsx — [candidatures-superviseurs v1]
// Formulaire de candidature en étapes (senior ou junior), enregistré en brouillon à chaque étape.

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Send } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { CONTRAT_VERSION } from "@/lib/contratSuperviseurs";
import {
  CHAMPS_MODIFIABLES, LIBELLE_MANQUE, SPECIALITES_ANIMALES, TELEPHONE_CM,
  chargerMaCandidature, chargerReferentiels, listerPieces, messageErreur, normaliserTelephone, notifierKessel,
  type Candidature, type Piece, type Referentiels, type TypeCandidature,
  type Diplome, type Experience, type Realisation, type Reference,
} from "@/lib/candidature";
import { Bouton, Carte, Champ, Chargement, Encart, Puces, TitreSection, champCls } from "./ui";
import ListeEditable, { lignesRemplies } from "./ListeEditable";
import Pieces from "./Pieces";

type Brouillon = Partial<Candidature>;

const ORIGINES = [
  { v: "tiktok", l: "TikTok" }, { v: "facebook", l: "Facebook" }, { v: "whatsapp", l: "WhatsApp" },
  { v: "bouche_a_oreille", l: "Bouche-à-oreille" }, { v: "ecole", l: "Mon école" },
  { v: "site_kessel", l: "Site Kessel" }, { v: "autre", l: "Autre" },
];

const ENGAGEMENTS = [
  "Les informations que je vais donner sont exactes. Une information fausse entraîne le rejet de ma candidature, ou mon retrait du catalogue si elle est découverte plus tard.",
  "J'autorise Kessel à vérifier mes diplômes auprès des établissements, à appeler mes référents et à voir une de mes réalisations, sur place ou en vidéo.",
  "Je répondrai seul à l'épreuve et je n'en diffuserai ni l'énoncé ni ma réponse.",
  "Je consens à ce que ma candidature soit enregistrée par des prestataires techniques dont les serveurs sont hors du Cameroun. Un dossier refusé est détruit après 6 mois ; un dossier admis est gardé pendant ma présence au catalogue puis 12 mois.",
  "Ma candidature ne crée aucun contrat et ne me donne aucun droit à être admis.",
];

// Niveau du diplôme : sert au calcul automatique de la note de formation (protocole KSSL-REC-04)
const NIVEAUX_DIPLOME = [
  { v: "doctorat", l: "Doctorat" },
  { v: "master", l: "Master ou Ingénieur agronome" },
  { v: "licence", l: "Licence ou Ingénieur des travaux" },
  { v: "bts", l: "BTS, DTS, HND ou DUT" },
  { v: "bt", l: "BT, Bac agricole" },
  { v: "autre", l: "Autre (CAP, attestation…)" },
];
const D_CHAMPS = [
  { cle: "niveau", label: "Niveau", choix: NIVEAUX_DIPLOME },
  { cle: "diplome", label: "Intitulé exact du diplôme", placeholder: "BTS Production végétale…" },
  { cle: "etablissement", label: "Établissement" },
  { cle: "annee", label: "Année" },
  { cle: "filiere", label: "Filière ou option" },
  { cle: "mention", label: "Mention (facultatif)" },
];
const E_CHAMPS = [
  { cle: "periode", label: "Période", placeholder: "03/2023 – 12/2024" },
  { cle: "employeur", label: "Employeur ou client" },
  { cle: "poste", label: "Poste" },
  { cle: "production", label: "Végétal ou animal" },
  { cle: "speculations", label: "Cultures ou élevages" },
  { cle: "taille", label: "Taille (ha ou têtes)", placeholder: "Ex. : 5 ha, ou 200 têtes" },
  { cle: "lien_specialite", label: "En lien avec votre spécialité principale ?", choix: [{ v: "oui", l: "Oui" }, { v: "non", l: "Non" }] },
  { cle: "missions", label: "Missions principales", large: true },
];
const R_CHAMPS = [
  { cle: "projet", label: "Projet" },
  { cle: "zone", label: "Zone et localité" },
  { cle: "annee", label: "Année" },
  { cle: "speculation", label: "Culture ou élevage" },
  { cle: "taille", label: "Surface ou effectif" },
  { cle: "budget", label: "Budget géré (FCFA)" },
  { cle: "resultat", label: "Résultat obtenu (chiffré)", large: true },
  { cle: "confirme_nom", label: "Qui peut le confirmer (nom)" },
  { cle: "confirme_tel", label: "Son téléphone", type: "tel" as const },
];
const REF_CHAMPS = [
  { cle: "nom", label: "Nom" },
  { cle: "fonction", label: "Fonction" },
  { cle: "lien", label: "Lien avec vous", placeholder: "Ancien employeur, client…" },
  { cle: "telephone", label: "Téléphone", type: "tel" as const },
  { cle: "periode", label: "Période" },
  { cle: "projet", label: "Projet concerné" },
];

// ---------- [candidatures-memoire v1] Copie locale du brouillon ----------
// Sur un petit téléphone, Chrome peut être fermé pendant l'ouverture de la galerie ou de l'appareil photo,
// puis recharger la page. Cette copie, gardée dans le navigateur, évite de renvoyer le candidat à l'étape 1.
type CopieLocale = { t: number; base: string; etape: number; f: Brouillon; specialites: string[]; zones: string[]; speculations: string[] };
const cleCopie = (id: string) => `kessel-candidature-${id}`;

function lireCopieLocale(id: string): CopieLocale | null {
  try {
    const brut = window.localStorage.getItem(cleCopie(id));
    if (!brut) return null;
    const c = JSON.parse(brut) as CopieLocale;
    if (typeof c.t !== "number" || typeof c.base !== "string" || typeof c.etape !== "number" || !c.f) return null;
    if (Date.now() - c.t > 30 * 24 * 3600 * 1000) return null; // copie de plus de 30 jours : ignorée
    return { ...c, specialites: c.specialites ?? [], zones: c.zones ?? [], speculations: c.speculations ?? [] };
  } catch { return null; }
}
function ecrireCopieLocale(id: string, c: CopieLocale) {
  try { window.localStorage.setItem(cleCopie(id), JSON.stringify(c)); } catch { /* stockage plein ou bloqué : sans effet */ }
}
function effacerCopieLocale(id: string) {
  try { window.localStorage.removeItem(cleCopie(id)); } catch { /* sans effet */ }
}

export default function Candidater({ type }: { type: TypeCandidature }) {
  const { user } = useAuth();
  const router = useRouter();
  const [chargement, setChargement] = useState(true);
  const [cand, setCand] = useState<Candidature | null>(null);
  const [ref, setRef] = useState<Referentiels | null>(null);
  const [f, setF] = useState<Brouillon>({});
  const [specialites, setSpecialites] = useState<string[]>([]);
  const [zones, setZones] = useState<string[]>([]);
  const [speculations, setSpeculations] = useState<string[]>([]);
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [etape, setEtape] = useState(0);
  const [enregistrement, setEnregistrement] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [manques, setManques] = useState<string[]>([]);
  const [engages, setEngages] = useState<boolean[]>(ENGAGEMENTS.map(() => false));
  const [contratLu, setContratLu] = useState(false);
  const [declaration, setDeclaration] = useState(false);
  const [sansFamille, setSansFamille] = useState(false);
  const [autre, setAutre] = useState(false);
  const [restaure, setRestaure] = useState(false);
  const [base, setBase] = useState("");

  const charger = useCallback(async () => {
    const [c, r] = await Promise.all([chargerMaCandidature(), chargerReferentiels()]);
    setRef(r);
    setCand(c);
    if (c && c.statut === "brouillon") {
      const [s, z, p, pc] = await Promise.all([
        supabase.from("candidature_specialites").select("specialite_id").eq("candidature_id", c.id),
        supabase.from("candidature_zones").select("zone_id").eq("candidature_id", c.id),
        supabase.from("candidature_speculations").select("speculation_id").eq("candidature_id", c.id),
        listerPieces(c.id),
      ]);
      let brouillon: Brouillon = c;
      let spe = (s.data ?? []).map((x: { specialite_id: string }) => x.specialite_id);
      let zon = (z.data ?? []).map((x: { zone_id: string }) => x.zone_id);
      let spc = (p.data ?? []).map((x: { speculation_id: string }) => x.speculation_id);
      // [candidatures-memoire v1] Si le téléphone a rechargé la page (mémoire saturée pendant le choix d'une photo),
      // on reprend l'étape en cours et les saisies pas encore enregistrées.
      const local = lireCopieLocale(c.id);
      if (local) {
        // Saisies locales reprises seulement si le serveur n'a pas changé depuis (pas d'édition faite ailleurs entre-temps)
        if (local.base === c.updated_at) {
          const champs: Brouillon = {};
          for (const k of CHAMPS_MODIFIABLES) if (k in local.f) (champs as Record<string, unknown>)[k] = (local.f as Record<string, unknown>)[k];
          brouillon = { ...c, ...champs };
          spe = local.specialites; zon = local.zones; spc = local.speculations;
        }
        setEtape(Math.max(0, Math.min(local.etape, (type === "senior" ? 8 : 6) - 1)));
      }
      setF(brouillon);
      setAutre(!!brouillon.specialite_autre);
      setSpecialites(spe);
      setZones(zon);
      setSpeculations(spc);
      setPieces(pc);
      setBase(c.updated_at);
      setRestaure(true);
    }
    setChargement(false);
  }, [type]);

  useEffect(() => { if (user) charger(); }, [user, charger]);

  // Copie locale tenue à jour à chaque saisie (après le chargement seulement, pour ne pas écraser une copie à restaurer)
  useEffect(() => {
    if (!restaure || !cand || cand.statut !== "brouillon") return;
    const t = window.setTimeout(() => ecrireCopieLocale(cand.id, { t: Date.now(), base, etape, f, specialites, zones, speculations }), 400);
    return () => window.clearTimeout(t);
  }, [restaure, cand, base, etape, f, specialites, zones, speculations]);

  const maj = (patch: Brouillon) => setF((x) => ({ ...x, ...patch }));
  const rafraichirPieces = async () => { if (cand) setPieces(await listerPieces(cand.id)); };

  const etapes = type === "senior"
    ? ["Identité", "Formation et expérience", "Réalisations", "Domaine", "Références", "Disponibilité", "Pièces", "Envoi"]
    : ["Identité", "Formation", "Domaine", "Motivation", "Pièces", "Envoi"];

  // Spécialités proposées : pour un junior, celles de sa filière seulement
  const specialitesProposees = useMemo(() => {
    const toutes = ref?.specialites ?? [];
    if (type === "senior" || !f.filiere) return toutes;
    return toutes.filter((s) => (f.filiere === "animal") === SPECIALITES_ANIMALES.includes(s.nom));
  }, [ref, type, f.filiere]);

  const speculationsProposees = useMemo(() => {
    const ids = new Set([...specialites, ...(f.specialite_principale_id ? [f.specialite_principale_id] : [])]);
    const vues = new Map<string, string>();
    for (const s of ref?.specialites ?? []) if (ids.has(s.id)) for (const p of s.speculations) vues.set(p.id, p.nom);
    return [...vues.entries()].map(([v, l]) => ({ v, l })).sort((a, b) => a.l.localeCompare(b.l, "fr"));
  }, [ref, specialites, f.specialite_principale_id]);

  // ---------- Démarrer une candidature ----------
  async function commencer() {
    setErreur(null);
    setEnregistrement(true);
    const { error } = await supabase.from("candidatures").insert({
      type, engagements_acceptes_at: new Date().toISOString(), contrat_version_lue: ref?.contrat_version ?? CONTRAT_VERSION,
    });
    setEnregistrement(false);
    if (error) return setErreur(messageErreur(error));
    setChargement(true);
    await charger();
  }

  // ---------- Enregistrer le brouillon ----------
  async function enregistrer(): Promise<boolean> {
    if (!cand) return false;
    setErreur(null);
    const patch: Record<string, unknown> = {};
    for (const k of CHAMPS_MODIFIABLES) if (k in f) patch[k] = (f as Record<string, unknown>)[k];
    // nettoyages
    for (const k of ["telephone", "whatsapp"] as const) {
      const v = (patch[k] as string | null | undefined) ?? "";
      patch[k] = v ? normaliserTelephone(v) : null;
    }
    if (patch.telephone && !TELEPHONE_CM.test(patch.telephone as string)) {
      setErreur("Téléphone : un numéro camerounais au format 6XX XXX XXX. C'est votre identifiant dans l'application.");
      return false;
    }
    if (patch.whatsapp && !/^\+[0-9]{8,15}$/.test(patch.whatsapp as string)) {
      setErreur("WhatsApp : numéro invalide. Laissez vide s'il est identique au téléphone.");
      return false;
    }
    for (const k of ["nom_complet", "lieu_naissance", "ville", "presentation", "origine_precision", "specialite_autre",
      "speculations_maitrisees", "honoraires_mois", "echelonnement", "liens_declares", "motivation"]) {
      if (typeof patch[k] === "string") patch[k] = (patch[k] as string).trim() || null;
    }
    patch.diplomes = lignesRemplies((f.diplomes ?? []) as Diplome[], ["niveau", "diplome", "etablissement", "annee"]);
    patch.experiences = lignesRemplies((f.experiences ?? []) as Experience[], ["periode", "employeur", "poste"]);
    patch.realisations = lignesRemplies((f.realisations ?? []) as Realisation[], ["projet", "resultat", "confirme_nom", "confirme_tel"]);
    patch.references_pro = lignesRemplies((f.references_pro ?? []) as Reference[], ["nom", "telephone"]);

    setEnregistrement(true);
    const u = await supabase.from("candidatures").update(patch).eq("id", cand.id).select("updated_at").maybeSingle();
    if (u.error) { setEnregistrement(false); setErreur(messageErreur(u.error)); return false; }
    if (u.data?.updated_at) setBase(u.data.updated_at as string);

    // listes liées : on remplace l'ensemble
    const id = cand.id;
    await supabase.from("candidature_specialites").delete().eq("candidature_id", id);
    await supabase.from("candidature_zones").delete().eq("candidature_id", id);
    await supabase.from("candidature_speculations").delete().eq("candidature_id", id);
    const toutesSpe = [...new Set([...specialites, ...(f.specialite_principale_id ? [f.specialite_principale_id] : [])])];
    const r = await Promise.all([
      toutesSpe.length ? supabase.from("candidature_specialites").insert(toutesSpe.map((s) => ({ candidature_id: id, specialite_id: s }))) : null,
      zones.length ? supabase.from("candidature_zones").insert(zones.map((z) => ({ candidature_id: id, zone_id: z }))) : null,
      speculations.length ? supabase.from("candidature_speculations").insert(speculations.map((s) => ({ candidature_id: id, speculation_id: s }))) : null,
    ]);
    setEnregistrement(false);
    if (r.some((x) => x?.error)) { setErreur("Enregistrement partiel. Réessayez."); return false; }
    return true;
  }

  async function suivant() {
    if (await enregistrer()) { setEtape((e) => Math.min(e + 1, etapes.length - 1)); window.scrollTo({ top: 0, behavior: "smooth" }); }
  }
  async function precedent() {
    await enregistrer();
    setEtape((e) => Math.max(e - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function envoyer() {
    if (!cand) return;
    setManques([]);
    if (!(await enregistrer())) return;
    setEnregistrement(true);
    const { data, error } = await supabase.rpc("soumettre_candidature", { p_id: cand.id });
    setEnregistrement(false);
    if (error) return setErreur(messageErreur(error));
    const res = data as { ok: boolean; manque?: string[] };
    if (!res.ok) return setManques(res.manque ?? []);
    effacerCopieLocale(cand.id);
    await notifierKessel("envoyee");
    router.push("/superviseurs/ma-candidature");
  }

  // ---------- Écrans ----------
  if (chargement) return <Chargement />;

  if (cand && cand.statut !== "brouillon" && !["refusee", "expiree", "validee"].includes(cand.statut)) {
    return (
      <Carte className="text-center">
        <CheckCircle2 size={32} className="mx-auto text-forest mb-3" />
        <p className="font-semibold text-forest-dark mb-2">Vous avez déjà une candidature en cours.</p>
        <Link href="/superviseurs/ma-candidature" className="inline-flex px-6 py-3 rounded-xl bg-forest text-white text-sm font-semibold mt-3">Suivre ma candidature</Link>
      </Carte>
    );
  }

  if (cand && cand.statut === "brouillon" && cand.type !== type) {
    const autre = cand.type === "senior" ? "senior" : "junior";
    return (
      <Carte className="text-center">
        <p className="font-semibold text-forest-dark mb-2">Vous avez déjà commencé une candidature {autre}.</p>
        <p className="text-sm text-ink-light mb-5">Une seule candidature à la fois. Pour changer de type, écrivez-nous sur WhatsApp au +237 659 374 501.</p>
        <Link href={`/superviseurs/candidater/${autre}`} className="inline-flex px-6 py-3 rounded-xl bg-forest text-white text-sm font-semibold">Reprendre ma candidature {autre}</Link>
      </Carte>
    );
  }

  if (!cand || cand.statut !== "brouillon") {
    const tout = engages.every(Boolean) && contratLu;
    return (
      <Carte>
        <TitreSection sous="Ces engagements s'appliquent dès maintenant, que vous soyez retenu ou non.">Avant de commencer</TitreSection>
        <div className="mb-5">
          <label className="flex items-start gap-3 text-sm text-ink-mid">
            <input type="checkbox" className="mt-1 accent-forest" checked={contratLu} onChange={(e) => setContratLu(e.target.checked)} />
            <span>
              J&apos;ai lu le <Link href="/superviseurs/contrat" target="_blank" className="text-forest font-semibold underline">contrat-cadre des Superviseurs</Link> (version {ref?.contrat_version ?? CONTRAT_VERSION}) et je sais que je devrai l&apos;accepter en ligne si je suis admis.
            </span>
          </label>
        </div>
        <div className="space-y-3 mb-6">
          {ENGAGEMENTS.map((txt, i) => (
            <label key={i} className="flex items-start gap-3 text-sm text-ink-mid">
              <input type="checkbox" className="mt-1 accent-forest" checked={engages[i]}
                onChange={(e) => setEngages((x) => x.map((v, j) => (j === i ? e.target.checked : v)))} />
              <span>{txt}</span>
            </label>
          ))}
        </div>
        {erreur && <div className="mb-4"><Encart ton="alerte">{erreur}</Encart></div>}
        <Bouton onClick={commencer} disabled={!tout} chargement={enregistrement}>
          Commencer ma candidature {type} <ArrowRight size={16} />
        </Bouton>
      </Carte>
    );
  }

  const uid = user?.id ?? "";
  const nomEtape = etapes[etape];

  return (
    <div className="space-y-6">
      {/* progression */}
      <div>
        <div className="flex justify-between text-xs text-ink-light mb-2">
          <span>Étape {etape + 1} sur {etapes.length} · {nomEtape}</span>
          <span>Brouillon enregistré à chaque étape</span>
        </div>
        <div className="h-1.5 bg-neutral-mid rounded-full overflow-hidden">
          <div className="h-full bg-amber transition-all" style={{ width: `${((etape + 1) / etapes.length) * 100}%` }} />
        </div>
      </div>

      <Carte>
        {nomEtape === "Identité" && (
          <div className="space-y-5">
            <TitreSection sous="Les champs marqués « annuaire » seront visibles des promoteurs si vous êtes retenu.">Identité</TitreSection>
            <Champ label="Nom complet (annuaire)" requis aide="Tel qu'il figure sur votre pièce d'identité.">
              <input className={champCls} maxLength={150} value={f.nom_complet ?? ""} onChange={(e) => maj({ nom_complet: e.target.value })} />
            </Champ>
            <Champ label="Sexe" requis aide="Sert uniquement aux statistiques d'ensemble. N'entre pas dans l'évaluation de votre dossier.">
              <Puces options={[{ v: "homme", l: "Homme" }, { v: "femme", l: "Femme" }]} valeur={f.sexe ?? null}
                onChange={(v) => maj({ sexe: v as "homme" | "femme" })} />
            </Champ>
            <div className="grid sm:grid-cols-2 gap-5">
              <Champ label="Date de naissance" requis>
                <input type="date" className={champCls} value={f.date_naissance ?? ""} onChange={(e) => maj({ date_naissance: e.target.value || null })} />
              </Champ>
              <Champ label="Lieu de naissance">
                <input className={champCls} maxLength={100} value={f.lieu_naissance ?? ""} onChange={(e) => maj({ lieu_naissance: e.target.value })} />
              </Champ>
              <Champ label="Ville de résidence (annuaire)" requis>
                <input className={champCls} maxLength={100} value={f.ville ?? ""} onChange={(e) => maj({ ville: e.target.value })} />
              </Champ>
              <Champ label="Téléphone" requis aide="Numéro camerounais : il servira d'identifiant dans l'application.">
                <input type="tel" inputMode="tel" className={champCls} placeholder="6XX XXX XXX" value={f.telephone ?? ""} onChange={(e) => maj({ telephone: e.target.value })} />
              </Champ>
              <Champ label="WhatsApp, s'il est différent">
                <input type="tel" inputMode="tel" className={champCls} placeholder="6XX XXX XXX" value={f.whatsapp ?? ""} onChange={(e) => maj({ whatsapp: e.target.value })} />
              </Champ>
              <Champ label="Langue de l'application">
                <Puces options={[{ v: "fr", l: "Français" }, { v: "en", l: "English" }]} valeur={f.langue_app ?? null}
                  onChange={(v) => maj({ langue_app: v as "fr" | "en" })} />
              </Champ>
              <Champ label="Distance maximale pour une descente (km)">
                <input type="number" min={0} max={2000} className={champCls} value={f.distance_max_km ?? ""}
                  onChange={(e) => maj({ distance_max_km: e.target.value ? Number(e.target.value) : null })} />
              </Champ>
              <Champ label="Moyens de déplacement">
                <Puces multiple options={[{ v: "moto", l: "Moto" }, { v: "voiture", l: "Voiture" }, { v: "transport_public", l: "Transport public" }]}
                  valeur={f.moyens_deplacement ?? []} onChange={(v) => maj({ moyens_deplacement: v as string[] })} />
              </Champ>
            </div>
            <Champ label={type === "senior" ? "Présentation (annuaire)" : "Présentation (facultatif)"} requis={type === "senior"}
              aide="Qui vous êtes, ce que vous savez faire, le type de projet où vous êtes le plus utile. 500 caractères au plus.">
              <textarea rows={4} maxLength={500} className={champCls} value={f.presentation ?? ""} onChange={(e) => maj({ presentation: e.target.value })} />
            </Champ>
            <Champ label="Comment avez-vous connu Kessel ?" requis>
              <Puces options={ORIGINES} valeur={f.origine ?? null} onChange={(v) => maj({ origine: v as string })} />
            </Champ>
            {f.origine === "autre" && (
              <Champ label="Précisez">
                <input className={champCls} maxLength={150} value={f.origine_precision ?? ""} onChange={(e) => maj({ origine_precision: e.target.value })} />
              </Champ>
            )}
          </div>
        )}

        {(nomEtape === "Formation et expérience" || nomEtape === "Formation") && (
          <div className="space-y-6">
            <TitreSection sous="Chaque diplôme sera vérifié auprès de l'établissement qui l'a délivré.">Formation</TitreSection>
            <ListeEditable<Diplome> libelle="Diplôme" minimum={1} maximum={6} champs={D_CHAMPS}
              valeur={(f.diplomes ?? []) as Diplome[]} onChange={(v) => maj({ diplomes: v })} />
            {type === "senior" && (
              <>
                <TitreSection sous="De la plus récente à la plus ancienne.">Expérience professionnelle</TitreSection>
                <Champ label="Années d'expérience de terrain au total (annuaire)" requis>
                  <input type="number" min={0} max={60} className={champCls} value={f.annees_experience ?? ""}
                    onChange={(e) => maj({ annees_experience: e.target.value ? Number(e.target.value) : null })} />
                </Champ>
                <ListeEditable<Experience> libelle="Expérience" minimum={1} maximum={10} champs={E_CHAMPS}
                  valeur={(f.experiences ?? []) as Experience[]} onChange={(v) => maj({ experiences: v })} />
              </>
            )}
          </div>
        )}

        {nomEtape === "Réalisations" && (
          <div className="space-y-5">
            <TitreSection sous="Des projets menés par vous-même, avec un résultat chiffré et une personne capable de le confirmer.">Trois réalisations vérifiables</TitreSection>
            <ListeEditable<Realisation> libelle="Réalisation" minimum={3} maximum={3} champs={R_CHAMPS}
              valeur={(f.realisations ?? []) as Realisation[]} onChange={(v) => maj({ realisations: v })} />
          </div>
        )}

        {nomEtape === "Domaine" && (
          <div className="space-y-5">
            <TitreSection sous="Dans l'application, un promoteur ne voit que les cultures et élevages rattachés à vos spécialités. Ne cochez que ce que vous pouvez prouver.">Domaine d&apos;intervention</TitreSection>
            <Champ label={type === "junior" ? "Filière de votre test" : "Type de production"} requis
              aide={type === "junior" ? "Votre test portera sur cette filière." : undefined}>
              <Puces
                options={type === "junior"
                  ? [{ v: "vegetal", l: "Végétal" }, { v: "animal", l: "Animal" }]
                  : [{ v: "vegetal", l: "Végétal" }, { v: "animal", l: "Animal" }, { v: "mixte", l: "Les deux" }]}
                valeur={f.filiere ?? null}
                onChange={(v) => {
                  if (type === "junior" && v !== f.filiere) { setSpecialites([]); setSpeculations([]); maj({ filiere: v as "vegetal" | "animal", specialite_principale_id: null }); }
                  else maj({ filiere: v as "vegetal" | "animal" | "mixte" });
                }} />
            </Champ>
            <Champ label="Spécialité principale" requis aide={type === "junior" ? "12 questions de votre test porteront sur elle." : "Elle décide de l'étude de cas que vous recevrez."}>
              <select className={champCls} value={f.specialite_principale_id ?? (autre ? "autre" : "")}
                onChange={(e) => {
                  if (e.target.value === "autre") { setAutre(true); maj({ specialite_principale_id: null }); }
                  else { setAutre(false); maj({ specialite_principale_id: e.target.value || null, specialite_autre: null }); }
                }}>
                <option value="">Choisissez…</option>
                {specialitesProposees.map((s) => <option key={s.id} value={s.id}>{s.nom}</option>)}
                {type === "senior" && <option value="autre">Autre (à préciser)</option>}
              </select>
            </Champ>
            {type === "senior" && autre && (
              <Champ label="Précisez votre spécialité et votre expérience" requis
                aide="Si vous êtes retenu, Kessel créera cette spécialité dans l'application.">
                <textarea rows={2} maxLength={300} className={champCls} value={f.specialite_autre ?? ""}
                  onChange={(e) => maj({ specialite_autre: e.target.value })} />
              </Champ>
            )}
            <Champ label="Autres spécialités (facultatif)">
              <Puces multiple options={specialitesProposees.filter((s) => s.id !== f.specialite_principale_id).map((s) => ({ v: s.id, l: s.nom }))}
                valeur={specialites.filter((s) => s !== f.specialite_principale_id)} onChange={(v) => setSpecialites(v as string[])} />
            </Champ>
            {type === "senior" ? (
              <Champ label="Cultures et élevages que vous maîtrisez le mieux" aide="Ex. tomate, piment, porc naisseur-engraisseur.">
                <textarea rows={2} maxLength={600} className={champCls} value={f.speculations_maitrisees ?? ""} onChange={(e) => maj({ speculations_maitrisees: e.target.value })} />
              </Champ>
            ) : (
              <Champ label="Cultures et élevages qui vous intéressent" requis aide="Kessel s'en sert pour vous proposer les missions qui vous correspondent.">
                {speculationsProposees.length
                  ? <Puces multiple options={speculationsProposees} valeur={speculations} onChange={(v) => setSpeculations(v as string[])} />
                  : <p className="text-sm text-ink-light">Choisissez d&apos;abord votre spécialité principale.</p>}
              </Champ>
            )}
            <Champ label="Zones agro-écologiques couvertes" requis={type === "senior"}>
              <Puces multiple options={(ref?.zones ?? []).map((z) => ({ v: z.id, l: z.nom }))} valeur={zones} onChange={(v) => setZones(v as string[])} />
            </Champ>
            {type === "senior" && (
              <div className="grid sm:grid-cols-2 gap-5">
                <Champ label="Rythme de suivi que vous pouvez assurer">
                  <Puces multiple options={[{ v: "hebdomadaire", l: "Chaque semaine" }, { v: "bimensuel", l: "Deux fois par mois" }, { v: "mensuel", l: "Une fois par mois" }, { v: "a_la_demande", l: "À la demande" }]}
                    valeur={f.rythmes_suivi ?? []} onChange={(v) => maj({ rythmes_suivi: v as string[] })} />
                </Champ>
                <Champ label="Projets suivis en même temps">
                  <input type="number" min={1} max={50} className={champCls} value={f.projets_simultanes ?? ""}
                    onChange={(e) => maj({ projets_simultanes: e.target.value ? Number(e.target.value) : null })} />
                </Champ>
              </div>
            )}
          </div>
        )}

        {nomEtape === "Références" && (
          <div className="space-y-5">
            <TitreSection sous="Au moins trois. L'une doit être un employeur ou un client des 3 dernières années. Kessel appellera chacune d'elles.">Références</TitreSection>
            <ListeEditable<Reference> libelle="Référence" minimum={3} maximum={5} champs={REF_CHAMPS}
              valeur={(f.references_pro ?? []) as Reference[]} onChange={(v) => maj({ references_pro: v })} />
          </div>
        )}

        {nomEtape === "Disponibilité" && (
          <div className="space-y-5">
            <TitreSection sous="Ces réponses servent à préparer vos futurs cahiers des charges techniques.">Disponibilité et honoraires</TitreSection>
            <Champ label="Activité actuelle">
              <Puces options={[{ v: "salarie", l: "Salarié" }, { v: "independant", l: "Indépendant" }, { v: "sans_emploi", l: "Sans emploi" }, { v: "etudiant", l: "Étudiant" }]}
                valeur={f.activite_actuelle ?? null} onChange={(v) => maj({ activite_actuelle: v as string })} />
            </Champ>
            <Champ label="Un employeur actuel interdit-il les missions extérieures ?">
              <Puces options={[{ v: "oui", l: "Oui" }, { v: "non", l: "Non" }, { v: "sans_objet", l: "Sans objet" }]}
                valeur={f.employeur_interdit ?? null} onChange={(v) => maj({ employeur_interdit: v as string })} />
            </Champ>
            <div className="grid sm:grid-cols-2 gap-5">
              <Champ label="Jours disponibles par semaine">
                <input type="number" min={1} max={7} className={champCls} value={f.jours_dispo ?? ""}
                  onChange={(e) => maj({ jours_dispo: e.target.value ? Number(e.target.value) : null })} />
              </Champ>
              <Champ label="Délai habituel pour répondre à une demande">
                <select className={champCls} value={f.delai_reponse ?? ""} onChange={(e) => maj({ delai_reponse: e.target.value || null })}>
                  <option value="">Choisissez…</option>
                  <option value="moins_24h">Moins de 24 heures</option>
                  <option value="24_72h">24 à 72 heures</option>
                  <option value="plus_72h">Plus de 72 heures</option>
                </select>
              </Champ>
              <Champ label="Honoraires d'une descente avec rapport (FCFA)" requis>
                <input type="number" min={0} className={champCls} value={f.honoraires_descente ?? ""}
                  onChange={(e) => maj({ honoraires_descente: e.target.value ? Number(e.target.value) : null })} />
              </Champ>
              <Champ label="Honoraires d'un mois de suivi, et rythme">
                <input className={champCls} maxLength={200} placeholder="150 000 FCFA, chaque semaine" value={f.honoraires_mois ?? ""} onChange={(e) => maj({ honoraires_mois: e.target.value })} />
              </Champ>
            </div>
            <Champ label="Échelonnement habituel du paiement">
              <input className={champCls} maxLength={200} placeholder="40 % au démarrage, 40 % à mi-parcours, 20 % à la fin" value={f.echelonnement ?? ""} onChange={(e) => maj({ echelonnement: e.target.value })} />
            </Champ>
            <Champ label="Liens avec des fournisseurs, acheteurs ou vendeurs de terrain" requis aide="Écrivez « Aucun » s'il n'y en a pas.">
              <textarea rows={2} maxLength={600} className={champCls} value={f.liens_declares ?? ""} onChange={(e) => maj({ liens_declares: e.target.value })} />
            </Champ>
            <Champ label="Motivation" requis aide="Pourquoi rejoindre le catalogue Kessel, et quel type de projet vous refuseriez. 700 caractères au plus.">
              <textarea rows={4} maxLength={700} className={champCls} value={f.motivation ?? ""} onChange={(e) => maj({ motivation: e.target.value })} />
            </Champ>
          </div>
        )}

        {nomEtape === "Motivation" && (
          <div className="space-y-5">
            <TitreSection>Motivation</TitreSection>
            <Champ label="Pourquoi voulez-vous devenir Superviseur junior ?" requis aide="Ce que vous voulez apprendre, et sur quel type de projet. 700 caractères au plus.">
              <textarea rows={5} maxLength={700} className={champCls} value={f.motivation ?? ""} onChange={(e) => maj({ motivation: e.target.value })} />
            </Champ>
          </div>
        )}

        {nomEtape === "Pièces" && (
          <div className="space-y-4">
            <TitreSection sous="PDF, JPG, PNG ou WEBP, 5 Mo au plus par fichier.">Pièces justificatives</TitreSection>
            {type === "senior" && <Pieces candidatureId={cand.id} userId={uid} type="cv" titre="CV à jour" pieces={pieces} onChange={rafraichirPieces} />}
            <Pieces candidatureId={cand.id} userId={uid} type="diplome" titre="Copie des diplômes déclarés" aide="Un fichier par diplôme." maximum={6} pieces={pieces} onChange={rafraichirPieces} />
            <Pieces candidatureId={cand.id} userId={uid} type="photo_profil" titre="Photo de profil" aide="Récente, de face, sur fond neutre. Elle sera affichée dans l'annuaire si vous êtes retenu."
              accept="image/jpeg,image/png,image/webp" pieces={pieces} onChange={rafraichirPieces} />
            {type === "senior" && (
              <Pieces candidatureId={cand.id} userId={uid} type="photo_realisation" titre="Photos datées de vos réalisations (facultatif)" maximum={10}
                accept="image/jpeg,image/png,image/webp" pieces={pieces} onChange={rafraichirPieces} />
            )}
            {type === "junior" && <Pieces candidatureId={cand.id} userId={uid} type="cv" titre="CV (facultatif)" pieces={pieces} onChange={rafraichirPieces} />}
          </div>
        )}

        {nomEtape === "Envoi" && (
          <div className="space-y-5">
            <TitreSection sous="Une fois envoyée, votre candidature ne peut plus être modifiée.">Vérifier et envoyer</TitreSection>
            <Encart titre="La suite">
              <p>Kessel vérifie votre dossier sous 7 jours. Vous suivez chaque étape sur votre page « Ma candidature ».</p>
              <p>{type === "senior"
                ? "Si votre dossier est confirmé, Kessel ouvre votre étude de cas : vous aurez 72 heures pour y répondre en ligne."
                : "Si votre dossier est confirmé, Kessel ouvre votre test : 20 questions, 30 minutes, une seule tentative."}</p>
            </Encart>
            {type === "senior" && (
              <label className="flex items-start gap-3 text-sm text-ink-mid">
                <input type="checkbox" className="mt-1 accent-forest" checked={sansFamille} onChange={(e) => setSansFamille(e.target.checked)} />
                <span>Aucune de mes références n&apos;est un membre de ma famille, et je les ai prévenues de l&apos;appel de Kessel.</span>
              </label>
            )}
            <label className="flex items-start gap-3 text-sm text-ink-mid">
              <input type="checkbox" className="mt-1 accent-forest" checked={declaration} onChange={(e) => setDeclaration(e.target.checked)} />
              <span>Je certifie exactes toutes les informations de ma candidature.</span>
            </label>
            {manques.length > 0 && (
              <Encart ton="alerte" titre="Il manque encore :">
                <ul className="list-disc pl-5">{manques.map((m) => <li key={m}>{LIBELLE_MANQUE[m] ?? m}</li>)}</ul>
              </Encart>
            )}
            <Bouton variante="ambre" onClick={envoyer} chargement={enregistrement}
              disabled={!declaration || (type === "senior" && !sansFamille)}>
              <Send size={16} /> Envoyer ma candidature
            </Bouton>
          </div>
        )}
      </Carte>

      {erreur && <Encart ton="alerte">{erreur}</Encart>}

      <div className="flex justify-between gap-3">
        {etape > 0 ? (
          <Bouton variante="secondaire" onClick={precedent} disabled={enregistrement}><ArrowLeft size={16} /> Précédent</Bouton>
        ) : <span />}
        {etape < etapes.length - 1 && (
          <Bouton onClick={suivant} chargement={enregistrement}>Enregistrer et continuer <ArrowRight size={16} /></Bouton>
        )}
      </div>
    </div>
  );
}
