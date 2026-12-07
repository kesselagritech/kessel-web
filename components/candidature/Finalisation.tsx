"use client";

// components/candidature/Finalisation.tsx — [candidatures-superviseurs v1]
// Après admission : acceptation du contrat en ligne (avec déclaration sur l'honneur, art. 3.4), pièces (CNI, casier facultatif pour les seniors, art. 3.4 bis), Mobile Money.

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, FileSignature, Send } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { CONTRAT_VERSION } from "@/lib/contratSuperviseurs";
import {
  LIBELLE_MANQUE, TELEPHONE_CM, chargerMaCandidature, formatDate, listerPieces, messageErreur, normaliserTelephone, notifierKessel,
  type Candidature, type Piece,
} from "@/lib/candidature";
import { Bouton, Carte, Champ, Chargement, Encart, Puces, TitreSection, champCls } from "./ui";
import Pieces from "./Pieces";

const ENG_SENIOR = [
  `J'ai lu en entier le contrat-cadre KSSL-REC-03 version ${CONTRAT_VERSION} et ses annexes, et je l'accepte.`,
  "Je déclare sur l'honneur n'avoir jamais été condamné pour vol, abus de confiance, escroquerie, détournement de fonds ou faux et usage de faux. Je sais qu'une fausse déclaration entraîne mon retrait immédiat du catalogue (article 3.4).",
  "Je suis un prestataire indépendant ; Kessel n'est pas mon employeur (article 4).",
  "Je n'avance jamais d'argent au promoteur et n'encaisse rien hors du circuit convenu ; je justifie chaque dépense (article 7).",
  "Je ne traite pas hors de l'application avec un client présenté par Kessel, pendant le contrat et 12 mois après ; un contournement entraîne mon retrait et une indemnité (article 9).",
  "Je réponds du travail des juniors qui interviennent sur mes missions, et je ne fais intervenir un junior connu grâce à Kessel que par sa mise en relation (articles 9.5 et 10).",
  "Je garde confidentielles les informations des promoteurs et les documents internes de Kessel (article 12).",
  "J'accepte le suivi du catalogue : relecture de mes 3 premiers CDCT, indicateurs, dossiers tests, mesures graduées avec droit de réponse (article 15).",
  "J'accepte que cette acceptation en ligne vaille signature (article 19).",
];
const ENG_JUNIOR = [
  `J'ai 18 ans révolus et j'ai lu en entier le contrat-cadre KSSL-REC-03 version ${CONTRAT_VERSION}.`,
  "Je déclare sur l'honneur n'avoir jamais été condamné pour vol, abus de confiance, escroquerie, détournement de fonds ou faux et usage de faux. Je sais qu'une fausse déclaration entraîne mon retrait immédiat du catalogue (article 3.4).",
  "Je respecte personnellement ses articles 6 (qualité), 7 (argent du promoteur), 8 (conflits d'intérêts), 9 (non-contournement, y compris 12 mois après ma dernière mission), 12 (confidentialité) et 13 (données).",
  "Je n'interviens que sur les missions pour lesquelles Kessel me met en relation avec un Superviseur senior ; je n'accepte pas seul de CDCF, n'émets pas de CDCT et n'encaisse aucune somme d'un promoteur.",
  "Kessel n'est ni mon employeur ni mon payeur ; sur une mission, je suis rémunéré par le Superviseur senior, au tarif convenu lors de la mise en relation (article 10.4).",
  "J'autorise Kessel à vérifier mon identité, à traiter mes données pour ma validation et le suivi des missions, à présenter mon nom, ma ville et mes spécialités aux Superviseurs seniors par son seul intermédiaire, et à transmettre ma photo et mon téléphone au senior de chaque mission (annexe 2).",
  "J'accepte que cette acceptation en ligne vaille signature (article 19).",
];

export default function Finalisation() {
  const { user } = useAuth();
  const router = useRouter();
  const [cand, setCand] = useState<Candidature | null>(null);
  const [chargement, setChargement] = useState(true);
  const [accepte, setAccepte] = useState<string | null>(null);
  const [coches, setCoches] = useState<boolean[]>([]);
  const [nom, setNom] = useState("");
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [argent, setArgent] = useState<boolean | null>(null);
  const [momo, setMomo] = useState("");
  const [erreur, setErreur] = useState<string | null>(null);
  const [manques, setManques] = useState<string[]>([]);
  const [envoi, setEnvoi] = useState(false);

  const charger = useCallback(async () => {
    const c = await chargerMaCandidature();
    setCand(c);
    if (c && c.statut === "admise") {
      const eng = c.type === "senior" ? ENG_SENIOR : ENG_JUNIOR;
      setCoches(eng.map(() => false));
      const [a, p] = await Promise.all([
        supabase.from("contrat_acceptations").select("accepted_at").eq("candidature_id", c.id).limit(1),
        listerPieces(c.id),
      ]);
      setAccepte((a.data?.[0] as { accepted_at: string } | undefined)?.accepted_at ?? null);
      setPieces(p);
      setMomo(c.telephone?.replace("+237", "") ?? "");
    }
    setChargement(false);
  }, []);

  useEffect(() => { charger(); }, [charger]);

  if (chargement) return <Chargement />;
  if (!cand || cand.statut !== "admise") {
    return (
      <Carte className="text-center">
        <p className="text-sm text-ink-mid mb-4">Cette étape n&apos;est pas ouverte pour votre candidature.</p>
        <Link href="/superviseurs/ma-candidature" className="text-forest font-semibold text-sm">Retour à ma candidature</Link>
      </Carte>
    );
  }

  const senior = cand.type === "senior";
  const engagements = senior ? ENG_SENIOR : ENG_JUNIOR;
  const rafraichir = async () => setPieces(await listerPieces(cand.id));

  async function accepter() {
    if (!cand) return;
    setErreur(null);
    const { error } = await supabase.rpc("accepter_contrat", {
      p_candidature: cand.id, p_nom_saisi: nom.trim(), p_engagements: engagements, p_user_agent: navigator.userAgent,
    });
    if (error) return setErreur(messageErreur(error));
    setAccepte(new Date().toISOString());
  }

  async function envoyer() {
    if (!cand) return;
    setErreur(null);
    setManques([]);
    const numero = senior ? normaliserTelephone(momo) : null;
    if (senior && (!numero || !TELEPHONE_CM.test(numero))) return setErreur("Numéro Mobile Money : un numéro camerounais au format 6XX XXX XXX.");
    if (senior && argent === null) return setErreur("Indiquez si vous manierez de l'argent pour le compte de promoteurs.");
    setEnvoi(true);
    const { data, error } = await supabase.rpc("finaliser_candidature", {
      p_candidature: cand.id, p_mobile_money: numero, p_maniera_argent: senior ? !!argent : false,
    });
    setEnvoi(false);
    if (error) return setErreur(messageErreur(error));
    const res = data as { ok: boolean; manque?: string[] };
    if (!res.ok) return setManques(res.manque ?? []);
    await notifierKessel("finalisation");
    router.push("/superviseurs/ma-candidature");
  }

  const uid = user?.id ?? "";
  const nomOk = nom.trim().length >= 3 && nom.trim().toLowerCase() === (cand.nom_complet ?? "").trim().toLowerCase();

  return (
    <div className="space-y-6">
      <Encart titre={`À faire avant le ${formatDate(cand.finalisation_limite)}`}>
        <p>1. Lire et accepter le contrat. 2. Envoyer les pièces demandées. 3. Valider l&apos;envoi.</p>
      </Encart>

      <Carte>
        <TitreSection sous={<>Lisez le <Link href="/superviseurs/contrat" target="_blank" className="text-forest font-semibold underline">contrat-cadre en entier</Link> avant de l&apos;accepter.</>}>
          1. Acceptation du contrat
        </TitreSection>
        {accepte ? (
          <p className="flex items-center gap-2 text-sm text-forest font-semibold"><CheckCircle2 size={18} /> Contrat accepté le {formatDate(accepte)}.</p>
        ) : (
          <div className="space-y-4">
            {engagements.map((t, i) => (
              <label key={i} className="flex items-start gap-3 text-sm text-ink-mid">
                <input type="checkbox" className="mt-1 accent-forest" checked={coches[i] ?? false}
                  onChange={(e) => setCoches((x) => x.map((v, j) => (j === i ? e.target.checked : v)))} />
                <span>{t}</span>
              </label>
            ))}
            <Champ label="Lu et approuvé : saisissez votre nom complet" requis aide={`Il doit être identique à celui de votre candidature : ${cand.nom_complet ?? ""}.`}>
              <input className={champCls} value={nom} onChange={(e) => setNom(e.target.value)} />
            </Champ>
            <Bouton onClick={accepter} disabled={!coches.every(Boolean) || !nomOk}><FileSignature size={16} /> J&apos;accepte le contrat</Bouton>
          </div>
        )}
      </Carte>

      <Carte>
        <TitreSection sous="Chaque pièce n'est consultée que par Kessel et sert uniquement à ce qui est indiqué.">2. Pièces à fournir</TitreSection>
        <div className="space-y-4">
          <Pieces candidatureId={cand.id} userId={uid} type="cni" maximum={2} pieces={pieces} onChange={rafraichir}
            titre="CNI recto verso (obligatoire)"
            aide="Vérifier que vous êtes bien la personne qui a candidaté et que vos paiements arrivent sur un compte à votre nom." />
          <Pieces candidatureId={cand.id} userId={uid} type="photo_profil" maximum={2} pieces={pieces} onChange={rafraichir} accept="image/jpeg,image/png,image/webp"
            titre="Photo de profil (si vous voulez la remplacer)"
            aide={senior ? "C'est elle que les promoteurs verront dans l'annuaire de l'application." : "Elle figure sur votre fiche dans l'annuaire interne de Kessel."} />
          {senior && (
            <>
              <Champ label="Manierez-vous de l'argent pour le compte de promoteurs ?" requis
                aide="Par exemple : acheter les intrants ou payer les ouvriers avec l'argent que le promoteur vous confie.">
                <Puces options={[{ v: "oui", l: "Oui" }, { v: "non", l: "Non" }]} valeur={argent === null ? null : argent ? "oui" : "non"}
                  onChange={(v) => setArgent(v === "oui")} />
              </Champ>
              <Pieces candidatureId={cand.id} userId={uid} type="casier" pieces={pieces} onChange={rafraichir}
                titre="Extrait de casier judiciaire, bulletin n° 3, de moins de 3 mois (facultatif)"
                aide="Pas obligatoire. Une fois vérifié, votre profil affiche la mention « Casier vérifié » pendant 12 mois : les promoteurs qui vous confient leur argent y sont attentifs (article 3.4 bis)." />
              <Champ label="Numéro Mobile Money pour vos paiements" requis aide="Il doit être enregistré au même nom que votre CNI.">
                <input type="tel" inputMode="tel" className={champCls} placeholder="6XX XXX XXX" value={momo} onChange={(e) => setMomo(e.target.value)} />
              </Champ>
            </>
          )}
        </div>
      </Carte>

      {manques.length > 0 && (
        <Encart ton="alerte" titre="Il manque encore :">
          <ul className="list-disc pl-5">{manques.map((m) => <li key={m}>{LIBELLE_MANQUE[m] ?? m}</li>)}</ul>
        </Encart>
      )}
      {erreur && <Encart ton="alerte">{erreur}</Encart>}

      <Carte className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm text-ink-mid">3. Une fois envoyé, Kessel contrôle vos pièces puis {senior ? "crée votre profil dans l'application" : "vous inscrit dans l'annuaire interne des juniors"}.</p>
        <Bouton variante="ambre" onClick={envoyer} chargement={envoi} disabled={!accepte}><Send size={16} /> Valider l&apos;envoi</Bouton>
      </Carte>
    </div>
  );
}
