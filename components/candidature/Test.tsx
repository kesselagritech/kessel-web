"use client";

// components/candidature/Test.tsx — [candidatures-superviseurs v1]
// Test des juniors : 20 questions, chrono tenu par le serveur, une seule tentative.

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Timer, Send } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { chargerMaCandidature, messageErreur, notifierKessel, type Candidature } from "@/lib/candidature";
import { Bouton, Carte, Chargement, Encart, TitreSection } from "./ui";

type Question = { id: string; enonce: string; choix: string[] };

export default function Test() {
  const router = useRouter();
  const [cand, setCand] = useState<Candidature | null>(null);
  const [chargement, setChargement] = useState(true);
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [fin, setFin] = useState<number | null>(null);
  const [reste, setReste] = useState<number>(0);
  const [reponses, setReponses] = useState<Record<string, number>>({});
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const envoye = useRef(false);
  const cle = cand ? `kessel-test-${cand.id}` : "";

  useEffect(() => {
    (async () => {
      const c = await chargerMaCandidature();
      setCand(c);
      setChargement(false);
    })();
  }, []);

  // Reprise après rechargement : le serveur renvoie les mêmes questions et la même échéance
  const ouvrir = useCallback(async () => {
    if (!cand) return;
    setErreur(null);
    const { data, error } = await supabase.rpc("qcm_demarrer", { p_candidature: cand.id });
    if (error) return setErreur(messageErreur(error));
    const d = data as { deadline_at: string; questions: Question[] };
    setQuestions(d.questions);
    setFin(new Date(d.deadline_at).getTime());
    try {
      const s = localStorage.getItem(`kessel-test-${cand.id}`);
      if (s) setReponses(JSON.parse(s) as Record<string, number>);
    } catch { /* stockage indisponible : on garde les réponses en mémoire */ }
  }, [cand]);

  const terminer = useCallback(async () => {
    if (!cand || envoye.current) return;
    envoye.current = true;
    setEnvoi(true);
    const { error } = await supabase.rpc("qcm_terminer", { p_candidature: cand.id, p_reponses: reponses });
    setEnvoi(false);
    if (error) { envoye.current = false; return setErreur(messageErreur(error)); }
    try { localStorage.removeItem(`kessel-test-${cand.id}`); } catch { /* rien */ }
    await notifierKessel("test");
    router.push("/superviseurs/ma-candidature");
  }, [cand, reponses, router]);

  // Chronomètre ; envoi automatique à zéro
  useEffect(() => {
    if (!fin) return;
    const t = setInterval(() => {
      const r = Math.max(0, Math.floor((fin - Date.now()) / 1000));
      setReste(r);
      if (r === 0) { clearInterval(t); terminer(); }
    }, 1000);
    return () => clearInterval(t);
  }, [fin, terminer]);

  function choisir(qid: string, i: number) {
    const nv = { ...reponses, [qid]: i };
    setReponses(nv);
    try { if (cle) localStorage.setItem(cle, JSON.stringify(nv)); } catch { /* rien */ }
  }

  if (chargement) return <Chargement />;

  if (!cand || cand.type !== "junior" || cand.statut !== "epreuve") {
    return (
      <Carte className="text-center">
        <p className="text-sm text-ink-mid mb-4">Le test n&apos;est pas ouvert pour votre candidature.</p>
        <Link href="/superviseurs/ma-candidature" className="text-forest font-semibold text-sm">Retour à ma candidature</Link>
      </Carte>
    );
  }

  if (!questions) {
    return (
      <Carte>
        <TitreSection sous="Lisez ces consignes avant de commencer.">Votre test</TitreSection>
        <ul className="text-sm text-ink-mid space-y-2 mb-6 list-disc pl-5">
          <li>20 questions à choix multiples : 12 sur votre spécialité principale, 8 sur les bases de votre filière.</li>
          <li>30 minutes à partir du clic sur « Commencer ». Le chronomètre continue même si vous fermez la page.</li>
          <li>Une seule tentative. À la fin du temps, vos réponses sont envoyées automatiquement.</li>
          <li>Une connexion stable est préférable. Si la page se ferme, revenez ici : vous retrouverez vos questions.</li>
        </ul>
        {erreur && <div className="mb-4"><Encart ton="alerte">{erreur}</Encart></div>}
        <Bouton variante="ambre" onClick={ouvrir}>Commencer le test</Bouton>
      </Carte>
    );
  }

  const mm = String(Math.floor(reste / 60)).padStart(2, "0");
  const ss = String(reste % 60).padStart(2, "0");
  const repondues = Object.keys(reponses).filter((k) => questions.some((q) => q.id === k)).length;

  return (
    <div className="space-y-5">
      <div className="sticky top-[64px] md:top-[80px] z-20 bg-forest-dark text-white rounded-xl px-5 py-3 flex items-center justify-between shadow-md">
        <span className="flex items-center gap-2 font-semibold" style={{ fontFamily: "var(--mono)" }}>
          <Timer size={18} className={reste < 300 ? "text-amber-mid" : ""} /> {mm}:{ss}
        </span>
        <span className="text-sm text-white/80">{repondues} / {questions.length} répondues</span>
      </div>

      {questions.map((q, i) => (
        <Carte key={q.id}>
          <p className="text-xs font-semibold text-amber-400 mb-2" style={{ fontFamily: "var(--mono)" }}>QUESTION {i + 1}</p>
          <p className="font-medium text-forest-dark mb-4">{q.enonce}</p>
          <div className="space-y-2">
            {q.choix.map((c, j) => (
              <label key={j} className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer text-sm transition-colors ${
                reponses[q.id] === j ? "border-forest bg-forest-light" : "border-neutral-mid hover:border-forest"}`}>
                <input type="radio" name={q.id} className="mt-0.5 accent-forest" checked={reponses[q.id] === j} onChange={() => choisir(q.id, j)} />
                <span className="text-ink-mid">{c}</span>
              </label>
            ))}
          </div>
        </Carte>
      ))}

      {erreur && <Encart ton="alerte">{erreur}</Encart>}
      <Carte className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm text-ink-mid">
          {repondues < questions.length ? `Il reste ${questions.length - repondues} question(s) sans réponse.` : "Toutes les questions ont une réponse."}
        </p>
        <Bouton variante="ambre" onClick={terminer} chargement={envoi}><Send size={16} /> Envoyer mes réponses</Bouton>
      </Carte>
    </div>
  );
}
