import React from "react";
import { RiToolsLine } from "react-icons/ri";

const Page = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
      <div className="text-center max-w-xl">

        {/* Ikona */}
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 rounded-3xl bg-gray-900 text-white flex items-center justify-center shadow-lg">
            <RiToolsLine size={48} />
          </div>
        </div>

        {/* Tytuł */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          Domki Wsienka Zakopane
        </h1>

        {/* Podtytuł */}
        <p className="text-xl font-semibold text-gray-700 mb-4">
          Podstrona w budowie
        </p>

        {/* Opis */}
        <p className="text-gray-500 leading-relaxed">
          Pracujemy nad tą częścią strony. Wkrótce pojawią się tutaj
          szczegółowe informacje o ofercie.
        </p>

        {/* Pasek „progress” vibe */}
        <div className="mt-10 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div className="bg-gray-900 h-full w-2/3 animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default Page;
