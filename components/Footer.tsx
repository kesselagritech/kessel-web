// components/Footer.tsx — [footer-v2 · nav-v3] version compacte sur téléphone, ordinateur et tablette inchangés
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-forest-dark pt-10 pb-8 md:pt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Marque */}
          <div>
            <Link href="/" className="inline-block mb-3 md:mb-4">
              <span className="text-2xl font-bold tracking-[0.02em]" style={{ fontFamily: "var(--serif)" }}>
                <span className="text-white">Kessel</span>
                <span style={{ color: "#E8B84D" }}> Agritech</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-2 md:mb-4">
              Digitalisation et professionnalisation du secteur agricole africain.
            </p>
            <div className="md:space-y-1 text-sm">
              <a href="mailto:contact@kesselagritech.com" className="text-white/70 hover:text-amber transition-colors flex items-center min-h-11 md:block md:min-h-0">contact@kesselagritech.com</a>
              <a href="https://wa.me/237659374501" className="text-white/70 hover:text-amber transition-colors flex items-center min-h-11 md:block md:min-h-0">+237 659 374 501</a>
              <p className="text-white/40 pt-1 md:pt-0">Douala (siège) · Kribi (exploitation)</p>
              <p className="text-white/30 text-xs pt-2"><span className="whitespace-nowrap">ETS KESSELAGRITECH</span> · <span className="whitespace-nowrap">RCCM CM-DLA-01-2026-A10-01810</span> · <span className="whitespace-nowrap">NIU P020018912337M</span></p>
            </div>
          </div>

          {/* Nos outils — masqué sur téléphone : le bouton « Menu » donne déjà ces liens */}
          <div className="hidden md:block">
            <h4 className="text-white font-semibold mb-4">Nos outils</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/application" className="text-white/60 hover:text-amber transition-colors">Application mobile</Link></li>
              <li><Link href="/bibliotheque" className="text-white/60 hover:text-amber transition-colors">Bibliothèque</Link></li>
              <li><Link href="/comparateur" className="text-white/60 hover:text-amber transition-colors">Comparateur de projets</Link></li>
              <li><Link href="/superviseurs" className="text-white/60 hover:text-amber transition-colors">Devenir Superviseur</Link></li>
            </ul>
          </div>


          {/* Légal */}
          <div>
            <h4 className="text-white font-semibold mb-1 md:mb-4">Légal</h4>
            <ul className="grid grid-cols-2 gap-x-4 md:block md:space-y-2 text-sm">
              <li><Link href="/contact" className="text-white/60 hover:text-amber transition-colors flex items-center min-h-11 leading-snug md:inline md:min-h-0">Contact</Link></li>
              <li><Link href="/cgu" className="text-white/60 hover:text-amber transition-colors flex items-center min-h-11 leading-snug md:inline md:min-h-0">Conditions d&apos;utilisation</Link></li>
              <li><Link href="/cgv" className="text-white/60 hover:text-amber transition-colors flex items-center min-h-11 leading-snug md:inline md:min-h-0">Conditions de vente</Link></li>
              <li><Link href="/confidentialite" className="text-white/60 hover:text-amber transition-colors flex items-center min-h-11 leading-snug md:inline md:min-h-0">Confidentialité</Link></li>
              <li><Link href="/mentions-legales" className="text-white/60 hover:text-amber transition-colors flex items-center min-h-11 leading-snug md:inline md:min-h-0">Mentions légales</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-4 md:pt-8 flex flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs md:text-sm">© 2026 Kessel Agritech. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <a href="https://wa.me/237659374501" className="text-white/40 hover:text-amber transition-colors inline-flex items-center justify-center w-11 h-11 -mr-3 md:w-auto md:h-auto md:mr-0" aria-label="WhatsApp">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
