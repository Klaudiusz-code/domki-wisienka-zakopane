"use client";

import React from "react";
import { IoHeart } from "react-icons/io5";

export default function AboutHost() {
  return (
    <section className="py-24 px-6 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#FAFAF5] skew-x-12 translate-x-20 z-0 hidden lg:block"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl shadow-gray-200/60 group">
              <img
                src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1200&auto=format&fit=crop"
                alt="Gospodarze"
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white font-serif italic text-lg">
                  "Dom jest tam, gdzie serce czuje się bezpiecznie."
                </p>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#E11D48]/10 rounded-full blur-2xl -z-10"></div>
          </div>

          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <span className="text-[#E11D48] font-serif text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
              O nas
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              Tworzymy miejsca, <br />
              do których się{" "}
              <span className="italic text-[#E11D48]">wraca</span>.
            </h2>
            <div className="space-y-6 text-gray-600 text-lg font-light leading-relaxed">
              <p>
                Cześć, jesteśmy rodzinką, która od lat kocha góry. Domki
                Wisienka zbudowaliśmy z myślą o tym, co sami chcielibyśmy
                znaleźć na wakacjach: cisza, komfort i widok, który zapiera
                dech.
              </p>
              <p>
                Każdy detal, od wyboru podłóg po ręcznie robione meble, był
                przez nas przemyślany. Nie jesteśmy wielką siecią hotelową –
                jesteśmy ludźmi, którzy chcą, byś poczuł się tu jak u siebie,
                tylko lepiej.
              </p>
            </div>

            <div className="mt-8 flex items-center justify-center lg:justify-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#FFF1F2] flex items-center justify-center text-[#E11D48]">
                <IoHeart size={24} />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-gray-900">
                  Z rodziną dla Ciebie
                </h4>
                <p className="text-xs text-gray-400 uppercase tracking-widest">
                  Gospodarze
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
