// components/candidature/HeroRecrutement.tsx — [candidatures-superviseurs v1c]
// Hero unique de toutes les pages du recrutement des Superviseurs (même photo, même voile).

import Image from "next/image";
import type { ReactNode } from "react";

export default function HeroRecrutement({ children, largeur = "max-w-5xl" }: { children: ReactNode; largeur?: string }) {
  return (
    <section className="relative bg-forest-dark pt-28 pb-16 md:pb-20 overflow-hidden">
      <Image src="/images/guide-hero.jpg" alt="" fill className="object-cover object-center" priority quality={85} />
      <div className="absolute inset-0 bg-forest-dark/70" />
      <svg className="absolute -right-[8%] -top-[20%] w-[45%] opacity-[0.05] pointer-events-none" viewBox="0 0 600 600" aria-hidden="true">
        <polygon points="300,20 560,150 560,450 300,580 40,450 40,150" stroke="white" strokeWidth="2" fill="none" />
      </svg>
      <div className={`${largeur} mx-auto px-6 relative z-10`}>{children}</div>
    </section>
  );
}
