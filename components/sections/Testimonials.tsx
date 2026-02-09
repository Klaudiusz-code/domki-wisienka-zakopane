"use client";

import React, { useState, useEffect } from "react";
import { IoMdQuote } from "react-icons/io";
import { IoCheckmarkCircle } from "react-icons/io5";

// ==========================================
// MOCK DATA (To co normalnie przyszłoby z API Booking)
// ==========================================
const reviewsData = [
  {
    id: 101,
    guestName: "Katarzyna Nowak",
    score: 10.0,
    date: "Styczeń 2024",
    comment:
      "Fantastyczny pobyt! Domek był nieskazitelnie czysty, a widok z tarasu po prostu nieziemski. Właściciele bardzo pomocni, a lokalizacja idealna – blisko na Krupówki, a jednocześnie cicho. Polecamy!",
    verified: true,
  },
  {
    id: 102,
    guestName: "Tomasz i Marta",
    score: 9.5,
    date: "Grudzień 2023",
    comment:
      "Świetne miejsce na rodzinny wyjazd. Dzieci bawiły się na śniegu przed domkiem, my natomiast cieszyliśmy się kominkiem. W pełni wyposażona kuchnia to duży plus. Na pewno wrócimy.",
    verified: true,
  },
  {
    id: 103,
    guestName: "Piotr K.",
    score: 9.0,
    date: "Listopad 2023",
    comment:
      "Bardzo wygodne łóżka i bardzo dobry sen. Lokalizacja pozwalała na szybkie dotarcie na stok narciarski. Mały minus za sygnał Wi-Fi w sypialni, ale w salonie było ok.",
    verified: true,
  },
  {
    id: 104,
    guestName: "Agnieszka",
    score: 10.0,
    date: "Październik 2023",
    comment:
      "Perłka w Zakopanem. Wystrój domku jest przepiękny – łączy tradycję z nowoczesnością. Polecam domek nr 4 dla par, szukających romantycznej atmosfery.",
    verified: true,
  },
];

export default function Testimonials() {
  const getScoreColor = (score: number) => {
    if (score >= 9.5) return "bg-[#E11D48] text-white shadow-[#E11D48]/30";
    if (score >= 9.0) return "bg-[#10B981] text-white shadow-[#10B981]/30";
    return "bg-gray-800 text-white shadow-gray-800/30";
  };

  return (
    <section className="py-24 px-6 bg-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(#E11D48_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-[#E11D48] font-serif text-xs font-bold uppercase tracking-[0.3em] mb-3 block">
              Opinie Gości
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight">
              Prawdziwe <span className="italic text-[#E11D48]">opinie</span>,
              prawdziwe doświadczenia.
            </h2>
          </div>

          <div className="flex items-center gap-4 bg-[#FAFAF5] px-6 py-4 rounded-2xl border border-gray-100">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#E11D48]">9.8</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                Średnia
              </div>
            </div>
            <div className="h-8 w-[1px] bg-gray-300"></div>
            <div className="text-xs text-gray-500 font-medium">
              Na podstawie 124 opinii
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {reviewsData.map((review) => (
            <article
              key={review.id}
              className="group relative bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-200/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full"
            >
              {/* Dekoracja */}
              <div className="absolute top-6 left-6 text-gray-50 group-hover:text-[#E11D48]/5 transition-colors pointer-events-none">
                <IoMdQuote size={48} />
              </div>

              <div>
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 font-serif">
                      {review.guestName}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      {review.verified && (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                          <IoCheckmarkCircle
                            size={12}
                            className="text-green-500"
                          />
                          Zweryfikowany
                        </span>
                      )}
                      <span className="text-xs text-gray-400 font-medium">
                        • {review.date}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${getScoreColor(review.score)}`}
                  >
                    {review.score.toFixed(1)}
                  </div>
                </div>

                <p className="text-gray-600 text-base leading-relaxed font-light italic relative z-10">
                  {review.comment}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-50 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">
                  Domki Wisienka
                </span>
                <span className="text-[#E11D48] text-xs font-bold group-hover:translate-x-1 transition-transform">
                  Zobacz więcej →
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://www.booking.com/..."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#003580] text-white text-sm font-bold rounded-lg hover:bg-[#00224f] transition-colors"
          >
            Zobacz wszystkie opinie na Booking.com
          </a>
        </div>
      </div>
    </section>
  );
}
