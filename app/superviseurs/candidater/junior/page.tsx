"use client";

// app/superviseurs/candidater/junior/page.tsx — [candidatures-superviseurs v1]
import Candidater from "@/components/candidature/Candidater";
import { Gabarit, GardeConnexion } from "@/components/candidature/ui";

export default function Page() {
  return (
    <Gabarit surtitre="Recrutement" titre={<>Candidature <em className="text-amber-light">Superviseur junior</em></>}
      intro="Votre dossier est enregistré à chaque étape : vous pouvez le reprendre plus tard depuis votre compte.">
      <GardeConnexion>
        <Candidater type="junior" />
      </GardeConnexion>
    </Gabarit>
  );
}
