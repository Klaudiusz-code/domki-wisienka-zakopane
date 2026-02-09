"use client";

import Link from "next/link";
import React from "react";
import {
  IoMapOutline,
  IoWalk,
  IoRestaurantOutline,
  IoArrowForward,
} from "react-icons/io5";

const selections = [
  {
    icon: <IoMapOutline />,
    title: "Krupówki",
    desc: "Kolorowy spacer po najsłynniejszej ulicy w Zakopanem. Tylko 5 minut spacerem.",
    time: "10 min",
  },
  {
    icon: <IoWalk />,
    title: "Szlak na Kasprowy",
    desc: "Legendarny punkt widokowy. Szlak łatwy, a widoki zapierają dech w piersiach.",
    time: "20 min",
  },
  {
    icon: <IoRestaurantOutline />,
    title: "Kuchnia Podhala",
    desc: "Oscypki, pierogi i góralskie specjały. Poczuj smak tradycji.",
    time: "15 min",
  },
];

export default function Surroundings() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-[#FAFAF5] overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E11D48]/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <span className="text-[#E11D48] font-serif text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
            W pobliżu
          </span>
          <h2 className="text-3xl md:text-6xl font-serif font-bold text-gray-900 mb-4 leading-tight">
            Co robić <span className="italic text-[#E11D48]">w Zakopanem</span>?
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Zadbaliśmy o Twoją wygodę. Wszystko, co musisz zobaczyć, jest w
            zasięgu ręki.
          </p>
        </div>

        <div className="space-y-4 md:space-y-6 mb-20">
          {selections.map((item, index) => (
            <div
              key={index}
              className="group flex flex-col md:flex-row items-center md:items-center gap-6 bg-white p-6 md:p-8 rounded-[2rem] border border-gray-100 hover:border-[#E11D48]/30 hover:shadow-xl hover:shadow-[#E11D48]/10 transition-all duration-300 cursor-default relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="w-16 h-16 md:w-20 md:h-20 bg-[#FFF1F2] text-[#E11D48] rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-[#E11D48] group-hover:text-white transition-all duration-300 z-10 shrink-0">
                {React.cloneElement(item.icon, {
                  size: 28,
                  className: "md:w-8 md:h-8",
                })}
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-2 md:gap-4 mb-2">
                  <h3 className="text-xl md:text-3xl font-serif font-bold text-gray-900">
                    {item.title}
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-gray-100 text-[10px] font-bold uppercase tracking-widest text-gray-400 border border-gray-200">
                    {item.time}
                  </span>
                </div>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-2xl md:max-w-xl">
                  {item.desc}
                </p>
              </div>

              <div className="hidden md:flex w-12 h-12 rounded-full border border-gray-200 items-center justify-center text-gray-300 group-hover:border-[#E11D48] group-hover:text-[#E11D48] transition-all duration-300 shrink-0">
                <IoArrowForward
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </div>
            </div>
          ))}
        </div>

        {/* --- MOCNE CTA --- */}
        <div className="bg-[#1a1a1a] rounded-[3rem] p-8 md:p-16 text-center text-white relative overflow-hidden group">
          {/* CSS PATTERN zamiast obrazka  szybsze i niezawodne */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(#E11D48 1px, transparent 1px)`,
              backgroundSize: "20px 20px",
            }}
          ></div>

          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#E11D48]/20 rounded-full blur-[80px] pointer-events-none group-hover:scale-150 transition-transform duration-700" />

          <div className="relative z-10">
            <h3 className="text-2xl md:text-4xl font-serif font-bold mb-6">
              To i wiele więcej atrakcji
            </h3>
            <p className="text-gray-400 mb-8 md:mb-10 max-w-lg mx-auto text-sm md:text-base">
              Sprawdź pełną mapę i listę rekomendacji w sekcji okolicy.
            </p>

            <Link
              href="/okolica"
              className="inline-flex items-center gap-4 px-8 md:px-12 py-4 md:py-5 bg-[#E11D48] text-white font-bold text-sm md:text-lg uppercase tracking-widest rounded-2xl hover:bg-[#BE123C] transition-all duration-300 shadow-lg shadow-[#E11D48]/30 group-hover:scale-105 hover:shadow-2xl hover:shadow-[#E11D48]/40"
            >
              Poznaj pełną okolicę
              <IoArrowForward />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
