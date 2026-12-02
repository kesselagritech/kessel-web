"use client";

// app/superviseurs/ma-candidature/etude-de-cas/page.tsx — [candidatures-superviseurs v1]
import EtudeDeCas from "@/components/candidature/EtudeDeCas";
import { Gabarit, GardeConnexion } from "@/components/candidature/ui";

export default function Page() {
  return (
    <Gabarit surtitre="Superviseurs Kessel" titre={<>Étude <em className="text-amber-light">de cas</em></>} intro="Répondez comme vous le feriez pour un vrai client, dans les 72 heures.">
      <GardeConnexion>
        <EtudeDeCas />
      </GardeConnexion>
    </Gabarit>
  );
}
