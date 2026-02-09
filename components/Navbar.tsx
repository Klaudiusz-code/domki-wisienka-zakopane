"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  IoMenu,
  IoClose,
  IoHome,
  IoChevronDown,
  IoStarHalfOutline,
  IoArrowForward,
} from "react-icons/io5";
import TopBar from "./TopBar";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <TopBar />

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
        <div className="max-w-[1400px] mx-auto px-6 h-24 flex items-center justify-between">
          {/* LOGO */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-[#E11D48] text-white flex items-center justify-center shadow-lg shadow-[#E11D48]/20 group-hover:scale-105 transition-transform duration-300">
              <IoHome className="w-5 h-5" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-serif font-bold text-gray-900 tracking-tight group-hover:text-[#E11D48] transition-colors">
                Domki Wisienka
              </span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-1">
                Zakopane
              </span>
            </div>
          </Link>

          <ul className="hidden lg:flex items-center h-full gap-1">
            {/* 1. START */}
            <li className="h-full flex items-center">
              <Link
                href="/"
                className="px-5 py-2 text-sm font-semibold text-gray-600 hover:text-black transition-colors h-16 flex items-center relative group"
              >
                Start
                <span className="absolute bottom-5 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>

            <li className="h-full flex items-center relative group/menu">
              <button className="px-5 py-2 text-sm font-bold text-[#E11D48] hover:text-[#BE123C] transition-colors flex items-center gap-1 h-16 focus:outline-none">
                Oferta
                <IoChevronDown
                  size={14}
                  className="transition-transform duration-300 group-hover/menu:rotate-180"
                />
              </button>

              <div className="absolute top-16 left-0 w-full h-8 pointer-events-none"></div>

              <div className="absolute top-[6.5rem] left-1/2 -translate-x-1/2 w-[500px] bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] p-3 opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all duration-300 transform translate-y-2 group-hover/menu:translate-y-0 z-50 border border-gray-100">
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/oferta/domek-4"
                    className="group/item relative h-40 rounded-xl overflow-hidden hover:bg-gray-50 transition-colors"
                  >
                    <div className="relative h-24 overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1587061949409-02df41d5e562?q=80&w=600&auto=format&fit=crop"
                        alt="Domek 4"
                        className="w-full h-full object-cover grayscale group-hover/item:grayscale-0 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <span className="text-white text-2xl font-serif italic font-bold drop-shadow-md">
                          4
                        </span>
                      </div>
                    </div>
                    <div className="px-3 pt-2">
                      <h3 className="text-sm font-serif font-bold text-gray-900">
                        Domek 4
                      </h3>
                      <p className="text-xs text-gray-500">
                        Kameralny i przytulny
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/oferta/domek-6"
                    className="group/item relative h-40 rounded-xl overflow-hidden hover:bg-gray-50 transition-colors"
                  >
                    <div className="relative h-24 overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=600&auto=format&fit=crop"
                        alt="Domek 6"
                        className="w-full h-full object-cover grayscale group-hover/item:grayscale-0 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <span className="text-white text-2xl font-serif italic font-bold drop-shadow-md">
                          6
                        </span>
                      </div>
                    </div>
                    <div className="px-3 pt-2">
                      <h3 className="text-sm font-serif font-bold text-gray-900">
                        Domek 6
                      </h3>
                      <p className="text-xs text-gray-500">
                        Dla większych grup
                      </p>
                    </div>
                  </Link>
                </div>
                <div className="mt-2 pt-3 border-t border-gray-100 px-2 flex justify-between items-center">
                  <Link
                    href="/regulamin"
                    className="text-xs font-bold text-gray-500 hover:text-[#E11D48] uppercase tracking-wider transition-colors"
                  >
                    Regulamin
                  </Link>
                </div>
              </div>
            </li>

            <li className="h-full flex items-center">
              <Link
                href="/okolica"
                className="px-5 py-2 text-sm font-semibold text-gray-600 hover:text-black transition-colors h-16 flex items-center relative group"
              >
                Okolica
                <span className="absolute bottom-5 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>

            <li className="h-full flex items-center">
              <Link
                href="/galeria"
                className="px-5 py-2 text-sm font-semibold text-gray-600 hover:text-black transition-colors h-16 flex items-center relative group"
              >
                Galeria
                <span className="absolute bottom-5 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>

            <li className="h-full flex items-center">
              <Link
                href="/kontakt"
                className="px-5 py-2 text-sm font-semibold text-[#E11D48] hover:text-[#BE123C] transition-colors h-16 flex items-center relative group"
              >
                Kontakt
                <span className="absolute bottom-5 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-[#E11D48] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          </ul>

          <div className="hidden lg:flex items-center pl-8 border-l border-gray-100">
            <Link
              href="/kontakt"
              className="flex items-center gap-2 px-6 py-3 bg-[#E11D48] text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#BE123C] transition-all duration-300 shadow-md shadow-[#E11D48]/20 hover:shadow-lg hover:-translate-y-0.5"
            >
              <IoStarHalfOutline className="w-4 h-4" />
              Zapytaj o miejsce
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Otwórz menu"
            aria-expanded={isMobileMenuOpen}
            className="lg:hidden p-2 text-gray-900 hover:text-[#E11D48] transition-colors focus:outline-none"
          >
            {isMobileMenuOpen ? <IoClose size={28} /> : <IoMenu size={28} />}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>

          <div className="absolute top-0 right-0 bottom-0 w-full max-w-md bg-white shadow-2xl animate-in slide-in-from-right-10 duration-300 ease-out flex flex-col">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white">
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-lg text-gray-900">
                  Menu
                </span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-gray-400 hover:text-[#E11D48] transition-colors"
              >
                <IoClose size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-1">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between p-4 rounded-xl text-lg font-serif font-bold text-gray-900 hover:bg-gray-50 transition-colors group"
              >
                Strona Główna
                <IoArrowForward
                  className="text-gray-300 group-hover:text-[#E11D48] transition-colors"
                  size={18}
                />
              </Link>

              <div className="mt-4">
                <div className="px-4 pb-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Nasze domki
                </div>

                <div className="bg-gray-50 rounded-xl p-2 space-y-1 border border-gray-100">
                  <Link
                    href="/oferta/domek-4"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between p-3 rounded-lg bg-white hover:bg-white shadow-sm border border-transparent hover:border-[#E11D48]/20 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-red-50 text-[#E11D48] flex items-center justify-center font-bold text-xs">
                        4
                      </div>
                      <span className="font-bold text-gray-800">Domek 4</span>
                    </div>
                    <span className="text-xs text-gray-400">Kameralny</span>
                  </Link>

                  <Link
                    href="/oferta/domek-6"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between p-3 rounded-lg bg-white hover:bg-white shadow-sm border border-transparent hover:border-[#E11D48]/20 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-red-50 text-[#E11D48] flex items-center justify-center font-bold text-xs">
                        6
                      </div>
                      <span className="font-bold text-gray-800">Domek 6</span>
                    </div>
                    <span className="text-xs text-gray-400">Przestronny</span>
                  </Link>
                </div>
              </div>

              <div className="h-px bg-gray-100 my-4"></div>

              <Link
                href="/okolica"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between p-4 rounded-xl text-base font-bold text-gray-700 hover:bg-gray-50 hover:text-[#E11D48] transition-colors"
              >
                Okolica
              </Link>

              <Link
                href="/galeria"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between p-4 rounded-xl text-base font-bold text-gray-700 hover:bg-gray-50 hover:text-[#E11D48] transition-colors"
              >
                Galeria
              </Link>

              <Link
                href="/kontakt"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between p-4 rounded-xl text-base font-bold text-gray-700 hover:bg-gray-50 hover:text-[#E11D48] transition-colors"
              >
                Kontakt
              </Link>

              <Link
                href="/regulamin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block mt-4 text-center text-xs font-bold text-gray-400 hover:text-gray-600 uppercase tracking-wider"
              >
                Regulamin
              </Link>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <Link
                href="/kontakt"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-4 bg-[#E11D48] text-white rounded-xl font-serif font-bold shadow-lg shadow-[#E11D48]/30 hover:bg-[#BE123C] transition-all active:scale-95"
              >
                <IoStarHalfOutline className="w-5 h-5" />
                Zapytaj o miejsce
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
