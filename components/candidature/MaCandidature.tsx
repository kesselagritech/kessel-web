"use client";

// components/candidature/MaCandidature.tsx — [candidatures-superviseurs v1]
// Fil de traitement vu par le candidat, et action à mener à l'étape en cours.

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, XCircle, Clock, KeyRound, Smartphone, ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  ETAPES_FIL, LIBELLE_MOTIF, LIBELLE_STATUT, chargerMaCandidature, formatDate,
  type Candidature, type Statut,
} from "@/lib/candidature";
import { Carte, Chargement, Encart, TitreSection } from "./ui";

type Evenement = { statut: Statut; message: string | null; created_at: string };

const ORDRE: Statut[] = ["envoyee", "verification", "epreuve", "entretien", "admise", "finalisation_envoyee", "validee"];

export default function MaCandidature() {
  const [cand, setCand] = useState<Candidature | null>(null);
  const [evts, setEvts] = useState<Evenement[]>([]);
  const [chargement, setChargement] = useState(true);
  const [pin, setPin] = useState<string | null>(null);
  const [pinLu, setPinLu] = useState(false);
  const [testFini, setTestFini] = useState(false);

  useEffect(() => {
    (async () => {
      const c = await chargerMaCandidature();
      setCand(c);
      if (c) {
        const { data } = await supabase.from("candidature_evenements")
          .select("statut,message,created_at").eq("candidature_id", c.id).order("created_at");
        setEvts((data as Evenement[]) ?? []);
        if (c.type === "junior" && c.statut === "epreuve") {
          const etat = await supabase.rpc("qcm_etat", { p_candidature: c.id });
          setTestFini(!!(etat.data as { termine?: boolean } | null)?.termine);
        }
      }
      setChargement(false);
    })();
  }, []);

  async function revelerPin() {
    if (!cand) return;
    const { data } = await supabase.rpc("lire_pin_initial", { p_candidature: cand.id });
    setPin((data as string | null) ?? null);
    setPinLu(true);
  }

  if (chargement) return <Chargement />;

  if (!cand) {
    return (
      <Carte className="text-center">
        <p className="font-semibold text-forest-dark mb-2">Vous n&apos;avez pas encore de candidature.</p>
        <Link href="/superviseurs" className="inline-flex px-6 py-3 rounded-xl bg-forest text-white text-sm font-semibold mt-3">Devenir Superviseur</Link>
      </Carte>
    );
  }

  if (cand.statut === "brouillon") {
    return (
      <Carte className="text-center">
        <p className="font-semibold text-forest-dark mb-2">Votre candidature {cand.type} est en brouillon.</p>
        <p className="text-sm text-ink-light">Elle ne sera examinée qu&apos;une fois envoyée.</p>
        <Link href={`/superviseurs/candidater/${cand.type}`} className="inline-flex px-6 py-3 rounded-xl bg-forest text-white text-sm font-semibold mt-5">Reprendre ma candidature</Link>
      </Carte>
    );
  }

  const dateDe = (s: Statut) => evts.filter((e) => e.statut === s).at(-1)?.created_at;
  const finale = cand.statut === "refusee" || cand.statut === "expiree";
  const rang = ORDRE.indexOf(cand.statut);
  const dernierMessage = [...evts].reverse().find((e) => e.message)?.message;
  const recandidature = cand.decided_at ? new Date(new Date(cand.decided_at).setMonth(new Date(cand.decided_at).getMonth() + 6)) : null;

  return (
    <div className="space-y-6">
      <Carte>
        <p className="text-xs uppercase tracking-wider text-amber font-semibold mb-1">Candidature {cand.type}</p>
        <TitreSection sous={cand.submitted_at ? `Envoyée le ${formatDate(cand.submitted_at)}` : undefined}>{LIBELLE_STATUT[cand.statut]}</TitreSection>

        <ol className="relative border-l-2 border-neutral-mid ml-3 space-y-5">
          {ETAPES_FIL.map((e, i) => {
            const faite = !finale ? i < rang || (i === rang && e.statut === "validee") : !!dateDe(e.statut);
            const enCours = !finale && i === rang && e.statut !== "validee";
            const d = dateDe(e.statut);
            return (
              <li key={e.statut} className="ml-6">
                <span className="absolute -left-[11px] bg-white">
                  {faite ? <CheckCircle2 size={20} className="text-forest" /> : enCours ? <Clock size={20} className="text-amber" /> : <Circle size={20} className="text-neutral-mid" />}
                </span>
                <p className={`text-sm font-semibold ${faite || enCours ? "text-forest-dark" : "text-ink-light"}`}>
                  {e.statut === "epreuve" ? (cand.type === "senior" ? "Étude de cas" : "Test en ligne") : e.titre}
                </p>
                {d && <p className="text-xs text-ink-light">{formatDate(d)}</p>}
              </li>
            );
          })}
          {finale && (
            <li className="ml-6">
              <span className="absolute -left-[11px] bg-white"><XCircle size={20} className="text-brick" /></span>
              <p className="text-sm font-semibold text-brick">{LIBELLE_STATUT[cand.statut]}</p>
              <p className="text-xs text-ink-light">{formatDate(cand.decided_at ?? cand.updated_at)}</p>
            </li>
          )}
        </ol>
      </Carte>

      {dernierMessage && !finale && <Encart titre="Message de Kessel">{dernierMessage}</Encart>}

      {/* Action selon l'étape */}
      {(cand.statut === "envoyee" || cand.statut === "verification") && (
        <Encart titre="Que se passe-t-il ?">
          <p>Kessel vérifie vos diplômes, vos références et une de vos réalisations. Comptez 7 jours.</p>
          <p>Vous serez prévenu ici et sur WhatsApp quand votre {cand.type === "senior" ? "étude de cas" : "test"} sera ouvert.</p>
        </Encart>
      )}

      {cand.statut === "epreuve" && cand.type === "junior" && testFini && (
        <Encart titre="Test rendu">
          <p>Vos réponses sont enregistrées. Kessel vous propose ensuite un court entretien.</p>
        </Encart>
      )}

      {cand.statut === "epreuve" && cand.type === "junior" && !testFini && (
        <Carte>
          <TitreSection sous="20 questions, 30 minutes, une seule tentative. Le chronomètre démarre quand vous cliquez.">Votre test est ouvert</TitreSection>
          <Link href="/superviseurs/ma-candidature/test" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber text-white text-sm font-semibold">
            Accéder au test <ArrowRight size={16} />
          </Link>
        </Carte>
      )}

      {cand.statut === "epreuve" && cand.type === "senior" && (
        <Carte>
          {cand.etude_cas_envoyee_at ? (
            <p className="text-sm text-ink-mid">Étude de cas rendue le {formatDate(cand.etude_cas_envoyee_at)}. Kessel vous propose ensuite un entretien.</p>
          ) : cand.etude_cas_ouverte_at ? (
            <>
              <TitreSection sous={`À rendre avant le ${new Date(new Date(cand.etude_cas_ouverte_at).getTime() + 72 * 3600 * 1000).toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" })}.`}>Votre étude de cas est ouverte</TitreSection>
              <Link href="/superviseurs/ma-candidature/etude-de-cas" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber text-white text-sm font-semibold">
                Ouvrir l&apos;étude de cas <ArrowRight size={16} />
              </Link>
            </>
          ) : (
            <p className="text-sm text-ink-mid">Votre étude de cas sera ouverte très prochainement.</p>
          )}
        </Carte>
      )}

      {cand.statut === "entretien" && (
        <Encart titre="Entretien">
          <p>Kessel vous contacte pour fixer la date de votre entretien.</p>
        </Encart>
      )}

      {cand.statut === "refusee" && (
        <Carte>
          <TitreSection>Votre candidature n&apos;a pas été retenue</TitreSection>
          <p className="text-sm text-ink-mid mb-2"><strong>Motif : </strong>{LIBELLE_MOTIF[cand.motif_refus_code ?? "autre"]}</p>
          {cand.motif_refus_texte && <p className="text-sm text-ink-mid mb-2">{cand.motif_refus_texte}</p>}
          {recandidature && (
            <p className="text-sm text-ink-light mt-4">
              Vous pourrez présenter une nouvelle candidature à partir du {formatDate(recandidature.toISOString())}. Votre dossier actuel sera détruit 6 mois après la décision.
            </p>
          )}
        </Carte>
      )}

      {cand.statut === "admise" && (
        <Carte>
          <TitreSection sous={`Vous avez jusqu'au ${formatDate(cand.finalisation_limite)} pour finaliser.`}>Félicitations, vous êtes admis</TitreSection>
          <p className="text-sm text-ink-mid mb-4">
            Dernière étape avant votre entrée {cand.type === "senior" ? "au catalogue" : "dans l'annuaire des juniors"} : lire et accepter le contrat,
            puis envoyer les pièces demandées. Passé ce délai, la candidature expire.
          </p>
          <Link href="/superviseurs/ma-candidature/finalisation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-forest text-white text-sm font-semibold">
            Finaliser ma candidature <ArrowRight size={16} />
          </Link>
        </Carte>
      )}

      {cand.statut === "finalisation_envoyee" && (
        <Encart titre="Pièces reçues">
          <p>Kessel contrôle vos pièces puis {cand.type === "senior" ? "crée votre profil dans l'application" : "vous inscrit dans l'annuaire interne des juniors"}.</p>
        </Encart>
      )}

      {cand.statut === "validee" && (
        <Carte>
          <TitreSection>{cand.type === "senior" ? "Bienvenue dans le catalogue Kessel" : "Bienvenue parmi les Superviseurs juniors Kessel"}</TitreSection>
          {cand.type === "senior" ? (
            <div className="space-y-4">
              <p className="text-sm text-ink-mid flex items-start gap-2"><Smartphone size={18} className="text-forest shrink-0" />
                Connectez-vous à l&apos;application Kessel avec votre numéro {cand.telephone} et le code PIN ci-dessous.</p>
              {!pinLu ? (
                <button type="button" onClick={revelerPin} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber text-white text-sm font-semibold">
                  <KeyRound size={16} /> Afficher mon code PIN
                </button>
              ) : pin ? (
                <Encart ton="succes" titre="Votre code PIN de départ">
                  <p className="text-3xl font-bold tracking-[0.4em] text-forest-dark" style={{ fontFamily: "var(--mono)" }}>{pin}</p>
                  <p>Notez-le maintenant : il ne sera plus jamais affiché. Changez-le dès votre première connexion.</p>
                </Encart>
              ) : (
                <Encart>Votre code PIN a déjà été affiché. Si vous l&apos;avez perdu, écrivez-nous sur WhatsApp au +237 659 374 501.</Encart>
              )}
              <Link href="/application" className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-amber">Télécharger l&apos;application <ArrowRight size={15} /></Link>
            </div>
          ) : (
            <p className="text-sm text-ink-mid">Quand un Superviseur senior a besoin d&apos;un junior pour une mission qui vous correspond, Kessel vous contacte pour la mise en relation.</p>
          )}
        </Carte>
      )}

      {cand.statut === "expiree" && (
        <Encart ton="alerte" titre="Candidature expirée">
          <p>Le délai d&apos;un mois pour finaliser est dépassé. Vous pouvez présenter une nouvelle candidature.</p>
        </Encart>
      )}
    </div>
  );
}
