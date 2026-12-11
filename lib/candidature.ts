// lib/candidature.ts — [candidatures-superviseurs v1]
// Types, libellés et petites fonctions partagés par les pages de candidature.

import { supabase } from "@/lib/supabase";

export type TypeCandidature = "senior" | "junior";
export type Statut =
  | "brouillon" | "envoyee" | "verification" | "epreuve" | "entretien"
  | "refusee" | "admise" | "finalisation_envoyee" | "validee" | "expiree";

export type Diplome = { niveau: string; diplome: string; etablissement: string; annee: string; filiere: string; mention: string };
export type Experience = { periode: string; employeur: string; poste: string; production: string; speculations: string; taille: string; lien_specialite: string; missions: string };
export type Realisation = { projet: string; zone: string; annee: string; speculation: string; taille: string; budget: string; resultat: string; confirme_nom: string; confirme_tel: string };
export type Reference = { nom: string; fonction: string; lien: string; telephone: string; periode: string; projet: string };

export type Candidature = {
  id: string;
  type: TypeCandidature;
  statut: Statut;
  nom_complet: string | null;
  sexe: "homme" | "femme" | null;
  date_naissance: string | null;
  lieu_naissance: string | null;
  ville: string | null;
  telephone: string | null;
  whatsapp: string | null;
  langue_app: "fr" | "en" | null;
  distance_max_km: number | null;
  moyens_deplacement: string[] | null;
  presentation: string | null;
  origine: string | null;
  origine_precision: string | null;
  diplomes: Diplome[];
  annees_experience: number | null;
  experiences: Experience[];
  realisations: Realisation[];
  references_pro: Reference[];
  filiere: "vegetal" | "animal" | "mixte" | null;
  specialite_principale_id: string | null;
  specialite_autre: string | null;
  speculations_maitrisees: string | null;
  rythmes_suivi: string[] | null;
  projets_simultanes: number | null;
  activite_actuelle: string | null;
  employeur_interdit: string | null;
  jours_dispo: number | null;
  delai_reponse: string | null;
  honoraires_descente: number | null;
  honoraires_mois: string | null;
  echelonnement: string | null;
  liens_declares: string | null;
  motivation: string | null;
  etude_cas_ouverte_at: string | null;
  etude_cas_envoyee_at: string | null;
  // [etude-relance v1] relance après un refus : Kessel impose « détailler » ou « ajuster » (48 h)
  etude_cas_relance_type: "detailler" | "ajuster" | null;
  etude_cas_relance_at: string | null;
  etude_cas_relance_envoyee_at: string | null;
  qcm_ouvert_at?: string | null; // [test-senior v1] test de sélection du senior ouvert (épreuve, ou rattrapage après l'entretien)
  motif_refus_code: string | null;
  motif_refus_texte: string | null;
  message_candidat: string | null;
  finalisation_limite: string | null;
  maniera_argent: boolean | null;
  mobile_money: string | null;
  submitted_at: string | null;
  decided_at: string | null;
  validated_at: string | null;
  compte_supprime_at?: string | null; // [superviseurs-suppression v1] compte Superviseur supprimé par Kessel
  created_at: string;
  updated_at: string;
};

// Colonnes lisibles par le candidat (le PIN et la réponse à l'étude de cas ne sont pas lus ici)
export const COLONNES =
  "id,type,statut,nom_complet,sexe,date_naissance,lieu_naissance,ville,telephone,whatsapp,langue_app," +
  "distance_max_km,moyens_deplacement,presentation,origine,origine_precision,diplomes,annees_experience," +
  "experiences,realisations,references_pro,filiere,specialite_principale_id,specialite_autre," +
  "speculations_maitrisees,rythmes_suivi,projets_simultanes,activite_actuelle,employeur_interdit,jours_dispo," +
  "delai_reponse,honoraires_descente,honoraires_mois,echelonnement,liens_declares,motivation," +
  "etude_cas_ouverte_at,etude_cas_envoyee_at,etude_cas_relance_type,etude_cas_relance_at,etude_cas_relance_envoyee_at,qcm_ouvert_at,motif_refus_code,motif_refus_texte,message_candidat," +
  "finalisation_limite,maniera_argent,mobile_money,submitted_at,decided_at,validated_at,compte_supprime_at,created_at,updated_at";

// Champs que le candidat peut modifier pendant le brouillon (doit refléter le GRANT UPDATE en base)
export const CHAMPS_MODIFIABLES = [
  "nom_complet", "sexe", "date_naissance", "lieu_naissance", "ville", "telephone", "whatsapp", "langue_app",
  "distance_max_km", "moyens_deplacement", "presentation", "origine", "origine_precision", "diplomes",
  "annees_experience", "experiences", "realisations", "references_pro", "filiere", "specialite_principale_id",
  "specialite_autre", "speculations_maitrisees", "rythmes_suivi", "projets_simultanes", "activite_actuelle",
  "employeur_interdit", "jours_dispo", "delai_reponse", "honoraires_descente", "honoraires_mois",
  "echelonnement", "liens_declares", "motivation",
] as const;

export type Referentiels = {
  contrat_version: string;
  specialites: { id: string; nom: string; speculations: { id: string; nom: string }[] }[];
  zones: { id: string; nom: string }[];
};

// Spécialités d'élevage : elles décident de l'étude de cas « animale » pour un senior
export const SPECIALITES_ANIMALES = ["Élevage bovin", "Élevage porcin", "Aviculture", "Pisciculture", "Petits ruminants"];

export const ETAPES_FIL: { statut: Statut; titre: string }[] = [
  { statut: "envoyee", titre: "Candidature envoyée" },
  { statut: "verification", titre: "Vérification du dossier" },
  { statut: "epreuve", titre: "Épreuve" },
  { statut: "entretien", titre: "Entretien" },
  { statut: "admise", titre: "Décision" },
  { statut: "finalisation_envoyee", titre: "Finalisation" },
  { statut: "validee", titre: "Entrée au catalogue" },
];

export const LIBELLE_STATUT: Record<Statut, string> = {
  brouillon: "Brouillon en cours",
  envoyee: "Candidature envoyée",
  verification: "Vérification du dossier",
  epreuve: "Épreuve en cours",
  entretien: "Entretien",
  refusee: "Candidature non retenue",
  admise: "Admis sous conditions",
  finalisation_envoyee: "Pièces envoyées, en cours de contrôle",
  validee: "Bienvenue dans le catalogue",
  expiree: "Candidature expirée",
};

export const LIBELLE_MOTIF: Record<string, string> = {
  dossier_incomplet: "Le dossier est resté incomplet.",
  info_non_confirmee: "Certaines informations n'ont pas pu être confirmées auprès des établissements ou des personnes citées.",
  references_non_confirmees: "Les références n'ont pas pu être confirmées.",
  experience_insuffisante: "L'expérience de terrain ne correspond pas encore au niveau attendu.",
  epreuve_insuffisante: "Le résultat de l'épreuve n'atteint pas le niveau attendu.",
  entretien_non_concluant: "L'entretien n'a pas été concluant.",
  hors_besoins: "Votre profil ne correspond pas aux besoins actuels du catalogue.",
  autre: "Voir la précision ci-dessous.",
};

export const LIBELLE_MANQUE: Record<string, string> = {
  nom_complet: "Nom complet", sexe: "Sexe", date_naissance: "Date de naissance",
  age_minimum: "Vous devez avoir au moins 18 ans", ville: "Ville", telephone: "Téléphone",
  origine: "Comment vous avez connu Kessel", filiere: "Filière", specialite_principale: "Spécialité principale",
  diplomes: "Au moins un diplôme", motivation: "Motivation", piece_diplome: "Copie d'au moins un diplôme",
  piece_photo_profil: "Photo de profil", presentation: "Présentation", annees_experience: "Années d'expérience",
  experiences: "Au moins une expérience", realisations: "Trois réalisations", references: "Trois références",
  zones: "Au moins une zone couverte", honoraires: "Honoraires d'une descente", liens_declares: "Liens à déclarer",
  piece_cv: "CV", filiere_test: "Choisissez végétal OU animal pour votre test", speculations_interet: "Au moins une culture ou un élevage qui vous intéresse",
  contrat: "Acceptation du contrat", piece_cni: "Copie de la CNI", piece_casier: "Extrait de casier judiciaire",
  mobile_money: "Numéro Mobile Money (+237 6XX XXX XXX)",
};

export const ERREURS_RPC: Record<string, string> = {
  recandidature_trop_tot: "Une candidature refusée ne peut être renouvelée qu'après 6 mois.",
  engagements_requis: "Les engagements doivent être acceptés.",
  test_indisponible: "Le test n'est pas disponible pour le moment.",
  test_termine: "Vous avez déjà passé le test.",
  banque_insuffisante: "Le test n'est pas encore prêt. Kessel vous préviendra dès qu'il le sera.",
  etude_indisponible: "L'étude de cas n'est pas disponible ou a déjà été rendue.",
  reponse_invalide: "Réponse trop longue ou invalide.",
  non_admis: "Cette étape n'est pas ouverte pour votre candidature.",
  delai_depasse: "Le délai d'un mois est dépassé.",
  deja_accepte: "Le contrat est déjà accepté.",
};

export function messageErreur(e: { message?: string } | null | undefined): string {
  const m = e?.message ?? "";
  for (const k of Object.keys(ERREURS_RPC)) if (m.includes(k)) return ERREURS_RPC[k];
  if (m.includes("candidatures_une_en_cours")) return "Vous avez déjà une candidature en cours.";
  return "Une erreur est survenue. Réessayez, ou écrivez-nous sur WhatsApp au +237 659 374 501.";
}

export const TELEPHONE_CM = /^\+2376[0-9]{8}$/;
export function normaliserTelephone(v: string): string {
  const chiffres = v.replace(/[^\d+]/g, "");
  if (/^6\d{8}$/.test(chiffres)) return "+237" + chiffres;
  if (/^2376\d{8}$/.test(chiffres)) return "+" + chiffres;
  return chiffres;
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

// Candidature « en cours » du compte (une seule possible), sinon la plus récente
export async function chargerMaCandidature(): Promise<Candidature | null> {
  const { data } = await supabase
    .from("candidatures")
    .select(COLONNES)
    .order("created_at", { ascending: false })
    .limit(1);
  return (data?.[0] as unknown as Candidature) ?? null;
}

export async function chargerReferentiels(): Promise<Referentiels | null> {
  const { data, error } = await supabase.rpc("candidature_referentiels");
  if (error) return null;
  return data as Referentiels;
}

// Prévient Kessel par e-mail (le serveur vérifie lui-même l'état de la candidature)
export async function notifierKessel(evenement: "envoyee" | "test" | "etude_cas" | "etude_relance" | "finalisation") {
  try {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    if (!token) return;
    await fetch("/api/candidatures/notifier", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ evenement }),
    });
  } catch {
    // l'alerte est un confort : son échec ne bloque pas le candidat
  }
}

// ---------- Pièces ----------
export type TypePiece = "cv" | "diplome" | "photo_profil" | "photo_realisation" | "cni" | "casier";
export type Piece = { id: string; type: TypePiece; storage_path: string; nom_fichier: string | null; taille: number | null; created_at: string };

export const TAILLE_MAX = 5 * 1024 * 1024;
export const FORMATS_ACCEPTES = ["application/pdf", "image/jpeg", "image/png", "image/webp"];

export async function listerPieces(candidatureId: string): Promise<Piece[]> {
  const { data } = await supabase
    .from("candidature_pieces")
    .select("id,type,storage_path,nom_fichier,taille,created_at")
    .eq("candidature_id", candidatureId)
    .order("created_at");
  return (data as Piece[]) ?? [];
}

// [candidatures-memoire v1] Réduit une photo dans le téléphone avant l'envoi :
// 1600 px au plus sur le grand côté, JPEG qualité 0,82 (≈ 200 à 500 Ko).
// Les petits téléphones n'envoient plus des photos de 4 à 8 Mo, et le plafond de 5 Mo n'est plus atteint.
// En cas d'échec (format non décodable, mémoire), on garde le fichier d'origine.
const COTE_MAX = 1600;
const SEUIL_COMPRESSION = 600 * 1024;

export async function compresserImage(fichier: File): Promise<File> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(fichier.type)) return fichier;
  if (typeof document === "undefined") return fichier;
  const url = URL.createObjectURL(fichier);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    await img.decode();
    const { naturalWidth: w, naturalHeight: h } = img;
    if (!w || !h) return fichier;
    if (fichier.size <= SEUIL_COMPRESSION && Math.max(w, h) <= COTE_MAX) return fichier;
    const k = Math.min(1, COTE_MAX / Math.max(w, h));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(w * k);
    canvas.height = Math.round(h * k);
    const ctx = canvas.getContext("2d");
    if (!ctx) return fichier;
    ctx.fillStyle = "#ffffff"; // fond blanc pour les PNG transparents
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    img.src = ""; // libère l'image décodée au plus tôt
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.82));
    canvas.width = 0; canvas.height = 0; // libère la mémoire du canvas
    if (!blob || blob.size >= fichier.size) return fichier;
    const nom = fichier.name.replace(/\.[^.]+$/, "") + ".jpg";
    return new File([blob], nom, { type: "image/jpeg", lastModified: Date.now() });
  } catch {
    return fichier;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function envoyerPiece(candidatureId: string, userId: string, type: TypePiece, fichierBrut: File): Promise<string | null> {
  const fichier = await compresserImage(fichierBrut);
  if (fichier.size > TAILLE_MAX) {
    return fichier.type === "application/pdf"
      ? "PDF trop lourd : 5 Mo au maximum. Réduisez-le (par exemple sur ilovepdf.com) ou envoyez une photo de chaque page."
      : "Fichier trop lourd : 5 Mo au maximum.";
  }
  if (!FORMATS_ACCEPTES.includes(fichier.type)) return "Format refusé : PDF, JPG, PNG ou WEBP uniquement.";
  const ext = (fichier.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5);
  const chemin = `${userId}/${candidatureId}/${type}-${Date.now()}.${ext}`;
  const up = await supabase.storage.from("candidatures").upload(chemin, fichier, { contentType: fichier.type, upsert: false });
  if (up.error) return "Envoi impossible. Vérifiez votre connexion et réessayez.";
  const ins = await supabase.from("candidature_pieces").insert({
    candidature_id: candidatureId, type, storage_path: chemin,
    nom_fichier: fichier.name.slice(0, 200), taille: fichier.size,
  });
  if (ins.error) {
    await supabase.storage.from("candidatures").remove([chemin]);
    return "Cette pièce ne peut pas être ajoutée à cette étape.";
  }
  return null;
}

export async function supprimerPiece(piece: Piece): Promise<string | null> {
  const del = await supabase.from("candidature_pieces").delete().eq("id", piece.id);
  if (del.error) return "Suppression impossible à cette étape.";
  await supabase.storage.from("candidatures").remove([piece.storage_path]);
  return null;
}
