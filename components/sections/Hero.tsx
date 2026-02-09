import Link from "next/link";
import { IoLocation, IoSnow, IoWifi, IoLogoWhatsapp, IoBed } from "react-icons/io5";

export default function Hero() {
  return (
    <section className="relative min-h-[850px] flex items-center bg-[#FFF9F5] py-20 overflow-hidden">
      
      <div className="max-w-[1400px] mx-auto px-6 w-full">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center h-full">
          
 
          <div className="md:col-span-5 flex flex-col justify-center text-center md:text-left">
            
            <div className="inline-flex items-center justify-center md:justify-start gap-3 mb-8">
              <div className="w-12 h-1 bg-[#E11D48]"></div>
              <span className="text-[#E11D48] text-xs font-bold uppercase tracking-[0.2em]">Domki Wisienka Zakopane</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              Twój azyl <br />
              <span className="text-[#E11D48] italic">pod Tatrami</span>
            </h1>

            <p className="text-lg text-gray-600 mb-10 max-w-md leading-relaxed font-light">
              Odkryj komfort i spokój w naszych całorocznych domkach. 
              Zapewniamy przestrzeń, w której naturze spotyka się z nowoczesnym designem.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4 text-gray-700">
                <div className="w-12 h-12 rounded-xl bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center text-xl">
                  <IoLocation />
                </div>
                <span className="font-medium">Świetna lokalizacja</span>
              </div>
              <div className="flex items-center gap-4 text-gray-700">
                <div className="w-12 h-12 rounded-xl bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center text-xl">
                  <IoSnow />
                </div>
                <span className="font-medium">Całoroczny komfort</span>
              </div>
              <div className="flex items-center gap-4 text-gray-700">
                <div className="w-12 h-12 rounded-xl bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center text-xl">
                  <IoWifi />
                </div>
                <span className="font-medium">Szybkie Wi-Fi</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                href="https://wa.me/48509205265"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#E11D48] text-white font-bold text-sm uppercase tracking-widest rounded-xl hover:bg-[#BE123C] transition-colors shadow-lg shadow-[#E11D48]/20 flex items-center justify-center w-full md:w-auto"
              >
                <IoLogoWhatsapp size={20} /> Zapytaj o miejsce
              </Link>
              <Link
                href="/oferta"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 border border-gray-200 font-bold text-sm uppercase tracking-widest rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center w-full md:w-auto"
              >
                Zobacz ofertę
              </Link>
            </div>

          </div>

   
          <div className="md:col-span-7 relative h-[500px] md:h-[650px]">
            
            <div className="absolute -top-4 -right-4 w-full h-full border border-[#E11D48]/10 rounded-[2.5rem] z-0"></div>
            
            <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl shadow-gray-200">
              <img 
                src="https://images.unsplash.com/photo-1587061949409-02df41d5e562?q=80&w=1600&auto=format&fit=crop" 
                alt="Wnętrze domku" 
                className="w-full h-full object-cover"
              />
              
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/60 to-transparent"></div>
              
              <div className="absolute bottom-8 left-8 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <IoBed size={20} />
                  <span className="text-xs font-bold uppercase tracking-widest">Domek 4 & 6 Osobowy</span>
                </div>
                <p className="text-gray-200 text-sm">Pełne wyposażenie • Parking • Wi-Fi</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}