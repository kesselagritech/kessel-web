"use client";

// app/superviseurs/ma-candidature/test/page.tsx — [candidatures-superviseurs v1]
import Test from "@/components/candidature/Test";
import { Gabarit, GardeConnexion } from "@/components/candidature/ui";

export default function Page() {
  return (
    <Gabarit surtitre="Superviseurs Kessel" titre={<>Test <em className="text-amber-light">junior</em></>} intro="20 questions, 30 minutes, une seule tentative.">
      <GardeConnexion>
        <Test />
      </GardeConnexion>
    </Gabarit>
  );
}
