"use client";

// app/superviseurs/ma-candidature/page.tsx — [candidatures-superviseurs v1]
import MaCandidature from "@/components/candidature/MaCandidature";
import { Gabarit, GardeConnexion } from "@/components/candidature/ui";

export default function Page() {
  return (
    <Gabarit surtitre="Superviseurs Kessel" titre={<>Ma <em className="text-amber-light">candidature</em></>} intro="Chaque étape de votre candidature, et ce qu'il vous reste à faire.">
      <GardeConnexion>
        <MaCandidature />
      </GardeConnexion>
    </Gabarit>
  );
}
