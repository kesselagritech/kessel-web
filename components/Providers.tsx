"use client";

import { AuthProvider } from "@/contexts/AuthContext";
import { SiteTracker } from "@/components/SiteTracker";
import { AnnoncesSite } from "@/components/AnnoncesSite";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <SiteTracker />
      <AnnoncesSite />
      {children}
    </AuthProvider>
  );
}
