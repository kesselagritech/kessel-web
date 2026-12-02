"use client";

// app/superviseurs/ma-candidature/finalisation/page.tsx — [candidatures-superviseurs v1]
import Finalisation from "@/components/candidature/Finalisation";
import { Gabarit, GardeConnexion } from "@/components/candidature/ui";

export default function Page() {
  return (
    <Gabarit surtitre="Superviseurs Kessel" titre={<>Finaliser <em className="text-amber-light">ma candidature</em></>} intro="Dernière étape avant votre entrée chez Kessel.">
      <GardeConnexion>
        <Finalisation />
      </GardeConnexion>
    </Gabarit>
  );
}
