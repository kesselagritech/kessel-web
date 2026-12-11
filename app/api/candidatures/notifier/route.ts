// app/api/candidatures/notifier/route.ts — [candidatures-superviseurs v1]
// Prévient Kessel par e-mail à chaque étape franchie par un candidat.
// Le serveur vérifie lui-même que l'étape annoncée vient vraiment d'être franchie (moins de 5 minutes).

import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createServiceClient, getUserFromRequest } from "@/lib/supabase-server";

const FENETRE_MS = 5 * 60 * 1000;
const SUJETS: Record<string, string> = {
  envoyee: "Nouvelle candidature",
  test: "Test de sélection rendu",
  etude_cas: "Étude de cas rendue",
  etude_relance: "Réponse à la relance de l'étude de cas",
  finalisation: "Pièces de finalisation reçues",
};

export async function POST(request: Request) {
  const user = await getUserFromRequest(request);
  if (!user) return NextResponse.json({ ok: false }, { status: 401 });

  const body = (await request.json().catch(() => null)) as { evenement?: string } | null;
  const evenement = body?.evenement ?? "";
  if (!SUJETS[evenement]) return NextResponse.json({ ok: false }, { status: 400 });

  const db = createServiceClient();
  const { data: c } = await db
    .from("candidatures")
    .select("id,type,statut,nom_complet,ville,telephone,submitted_at,etude_cas_envoyee_at,etude_cas_relance_envoyee_at,updated_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (!c) return NextResponse.json({ ok: false }, { status: 404 });

  let moment: string | null = null;
  if (evenement === "envoyee" && c.statut === "envoyee") moment = c.submitted_at;
  if (evenement === "etude_cas") moment = c.etude_cas_envoyee_at;
  if (evenement === "etude_relance") moment = c.etude_cas_relance_envoyee_at;
  if (evenement === "finalisation" && c.statut === "finalisation_envoyee") moment = c.updated_at;
  if (evenement === "test") {
    const { data: p } = await db.from("qcm_passages").select("finished_at").eq("candidature_id", c.id).maybeSingle();
    moment = p?.finished_at ?? null;
  }
  if (!moment || Date.now() - new Date(moment).getTime() > FENETRE_MS) {
    return NextResponse.json({ ok: true, envoye: false });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ ok: true, envoye: false });
  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from: "Kessel <contact@kesselagritech.com>",
    to: "contact@kesselagritech.com",
    subject: `[Candidatures] ${SUJETS[evenement]} · ${c.type} · ${c.nom_complet ?? "sans nom"}`,
    text: `${SUJETS[evenement]}

Candidat   : ${c.nom_complet ?? "(non renseigné)"}
Type       : ${c.type}
Ville      : ${c.ville ?? "(non renseignée)"}
Téléphone  : ${c.telephone ?? "(non renseigné)"}
Étape      : ${c.statut}

À traiter dans l'admin : Kessel Web > Candidatures.
`,
  });
  if (error) console.error("notifier candidature:", error);
  return NextResponse.json({ ok: true, envoye: !error });
}
