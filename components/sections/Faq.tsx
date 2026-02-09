"use client";

import React, { useState } from "react";
import {
  IoChevronDown,
  IoInformationCircle,
  IoHomeOutline,
  IoCardOutline,
} from "react-icons/io5";

const faqData = [
  {
    category: "Rezerwacja i Płatność",
    icon: <IoCardOutline />,
    color: "#E11D48",
    items: [
      {
        question: "Jak mogę dokonać rezerwacji?",
        answer:
          "Rezerwacji możesz dokonać bezpośrednio przez naszą stronę internetową, wysyłając e-mail lub dzwoniąc. Preferujemy bezpośredni kontakt, aby móc dopasować ofertę do Twoich potrzeb.",
      },
      {
        question: "Jakie są warunki płatności?",
        answer:
          "Wymagamy wpłaty zaliczki w wysokości 30% wartości pobytu w momencie rezerwacji. Pozostała kwota płatna jest gotówką lub kartą przy odbiorze kluczy.",
      },
    ],
  },
  {
    category: "Domki i Wyposażenie",
    icon: <IoHomeOutline />,
    color: "#059669",
    items: [
      {
        question: "Czy w domku jest dostęp do Internetu?",
        answer:
          "Tak, każdy domek wyposażony jest w szybkie łącze światłowodowe. Jakość sygnału pozwala na komfortową pracę zdalną oraz streaming wideo.",
      },
      {
        question: "Czy w domku można palić w kominku?",
        answer:
          "Oczywiście. Wszystkie nasze domki posiadają funkcjonalne kominki. Przy zameldowaniu zapewniamy pierwszą darmową porcję drewna.",
      },
    ],
  },
  {
    category: "Okolica i Dojazd",
    icon: <IoInformationCircle />,
    color: "#2563EB", 
    items: [
      {
        question: "Gdzie mogę zaparkować samochód?",
        answer:
          "Każdy domek posiada prywatne miejsce parkingowe na terenie posesji. Miejsca są monitorowane i ogrodzone.",
      },
      {
        question: "Jak daleko na Krupówki?",
        answer:
          "Do centrum Zakopanego (Krupówki) spacerem dotrzesz w około 15-20 minut. Do dolnej stacji Kasprowego Wierchu jedzie się autem około 10 minut.",
      },
    ],
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id: any) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-24 px-6 bg-[#F9FAFB]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-[#E11D48] uppercase bg-[#E11D48]/5 rounded-full">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
            Często zadawane <span className="text-[#E11D48]">pytania</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Szukasz odpowiedzi? Zbieraliśmy najważniejsze informacje dla naszych
            gości w jednym miejscu.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {faqData.map((category, catIndex) => (
            <div
              key={catIndex}
              className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden"
            >
              <div className="p-8 pb-4 border-b border-gray-50 flex items-center gap-4 bg-white sticky top-0 z-10">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg shadow-gray-400/50 shrink-0"
                  style={{ backgroundColor: category.color }}
                >
                  {React.cloneElement(category.icon, { size: 24 })}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 font-serif">
                    {category.category}
                  </h3>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-widest mt-0.5">
                    Sekcja {catIndex + 1}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-gray-50">
                {category.items.map((item, itemIndex) => {
                  const id = `${catIndex}-${itemIndex}`;
                  const isOpen = openId === id;

                  return (
                    <div key={itemIndex} className="group">
                      <button
                        onClick={() => toggle(id)}
                        className="w-full px-8 py-6 flex items-start justify-between text-left focus:outline-none hover:bg-gray-50/50 transition-colors duration-200"
                      >
                        <div className="flex-1 pr-8">
                          <h4
                            className={`text-lg font-medium transition-colors duration-300 ${
                              isOpen
                                ? "text-[#E11D48] font-bold"
                                : "text-gray-800"
                            }`}
                          >
                            {item.question}
                          </h4>
                        </div>

                        <div
                          className={`mt-1 shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 border
                            ${
                              isOpen
                                ? `bg-white border-[#category.color] text-[${category.color}] rotate-180 shadow-sm`
                                : "bg-gray-100 border-transparent text-gray-400 group-hover:bg-gray-200"
                            }`}
                          style={
                            isOpen
                              ? {
                                  borderColor: category.color,
                                  color: category.color,
                                }
                              : {}
                          }
                        >
                          <IoChevronDown size={18} />
                        </div>
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-out
                          ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}
                        `}
                      >
                        <div className="overflow-hidden">
                          <div className="px-8 pb-8 pt-0 text-gray-600 leading-relaxed text-base">
                            {item.answer}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm mb-4">
            Nie znalazłeś odpowiedzi?
          </p>
          <a
            href="/kontakt"
            className="inline-flex items-center gap-2 text-[#E11D48] font-bold hover:underline underline-offset-4 transition-all"
          >
            Napisz do nas bezpośrednio
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
