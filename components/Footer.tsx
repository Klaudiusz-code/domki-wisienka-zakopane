import Link from "next/link";
import { IoLogoFacebook, IoLogoInstagram, IoLocation, IoPhonePortrait } from "react-icons/io5";

export default function Footer() {
  return (
    <footer className="bg-[#4C0519] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          
          {/* Kolumna 1: O nas */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white">
                <span className="font-bold text-xl">W</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Domki Wisienka</h3>
                <p className="text-xs text-[#FECDD3] tracking-widest uppercase">Zakopane</p>
              </div>
            </div>
            <p className="text-[#FFE4E6] text-sm leading-relaxed">
              Twój azyl pod Tatrami. Oferujemy całoroczne, komfortowe domki dla rodzin i par, którzy cenią naturę i spokój.
            </p>
          </div>

          {/* Kolumna 2: Menu główne (Przedziałka) */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider text-[#FECDD3] border-b border-white/10 pb-2">Nawigacja</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/oferta" className="text-[#FFE4E6] hover:text-white transition-colors">Oferta domków</Link></li>
              <li><Link href="/okolica" className="text-[#FFE4E6] hover:text-white transition-colors">Atrakcje okolicy</Link></li>
              <li><Link href="/galeria" className="text-[#FFE4E6] hover:text-white transition-colors">Galeria</Link></li>
              <li><Link href="/regulamin" className="text-[#FFE4E6] hover:text-white transition-colors">Regulamin</Link></li>
            </ul>
          </div>

          {/* Kolumna 3: Kontakt (Przedziałka) */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider text-[#FECDD3] border-b border-white/10 pb-2">Kontakt</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <IoPhonePortrait className="text-[#FECDD3] mt-1" />
                <div>
                  <p className="text-xs text-gray-400">Telefon</p>
                  <a href="tel:+48509205265" className="text-[#FFE4E6] hover:text-white font-semibold">509 205 265</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <IoLocation className="text-[#FECDD3] mt-1" />
                <div>
                  <p className="text-xs text-gray-400">Adres</p>
                  <p className="text-[#FFE4E6]">ul. Przykładowa 123<br />Zakopane, Polska</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center mt-1">
                  <span className="text-[10px]">@</span>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Email</p>
                  <a href="mailto:taternik@poczta.fm" className="text-[#FFE4E6] hover:text-white">taternik@poczta.fm</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Kolumna 4: Socials (Przedziałka) */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider text-[#FECDD3] border-b border-white/10 pb-2">Śledź nas</h4>
            <p className="text-xs text-gray-400 mb-4">Zobacz zdjęcia gości i aktualności.</p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#E11D48] transition-colors">
                <IoLogoFacebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#E11D48] transition-colors">
                <IoLogoInstagram size={20} />
              </a>
            </div>
            
            {/* Mini Widget - np. Pogoda / Mapa (wizualnie) */}
            <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-300">Zakopane</span>
                <span className="font-bold">2 C</span>
              </div>
              <div className="w-full bg-white/10 h-1 mt-2 rounded-full overflow-hidden">
                <div className="bg-[#FECDD3] h-full w-2/3"></div>
              </div>
            </div>
          </div>

        </div>

        {/* Dolna stopka - Przedziałka */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-[#FECDD3] gap-4">
          <p>© 2024 Domki Wisienka. Wszelkie prawa zastrzeżone.</p>
          <div className="flex gap-6">
            <Link href="/polityka-prywatnosci" className="hover:text-white">Polityka Prywatności</Link>
            <Link href="/rodo" className="hover:text-white">RODO</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}