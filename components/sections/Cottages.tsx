import Link from "next/link";
import { IoHeart } from "react-icons/io5";

const cottages = [
  {
    id: 1,
    title: "Domek Wisienka 4",
    subtitle: "Kameralny",
    desc: "Idealny dla par i małych rodzin. Przestrzeń, w której odnajdziesz spokój po górskich wyprawach.",
    image:
      "https://images.unsplash.com/photo-1587061949409-02df41d5e562?q=80&w=1200&auto=format&fit=crop",
    specs: ["2 Sypialnie", "Taras", "Ogrzewanie"],
  },
  {
    id: 2,
    title: "Domek Wisienka 6",
    subtitle: "Przestronny",
    desc: "Dla większych grup przyjaciół i rodzin. Trzy sypialnie, duża jadalnia i widok na szczyty.",
    image:
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1200&auto=format&fit=crop",
    specs: ["3 Sypialnie", "Kominek", "Ogród"],
  },
];

export default function Cottages() {
  return (
    <section className="py-32 px-6 bg-[#FFF9F5] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#E11D48]/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#E11D48]/5 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <span className="text-[#E11D48] font-serif text-xs font-bold uppercase tracking-[0.2em] mb-4 block">
            Kolekcja
          </span>
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-6 tracking-tight leading-tight">
            Wybierz swój <br />{" "}
            <span className="italic text-[#E11D48]">idealny dom</span>
          </h2>
          <p className="text-gray-600 text-lg font-light leading-relaxed">
            Odkryj przestrzeń stworzoną do relaksu. Ciepło, widok i prywatność w
            Zakopanem.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-32">
          <div className="lg:col-span-7 relative h-[600px] lg:h-[700px] rounded-[3rem] overflow-hidden shadow-xl shadow-gray-200">
            <img
              src={cottages[0].image}
              alt={cottages[0].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md px-6 py-3 rounded-full shadow-lg">
              <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                Oferta
              </span>
              <span className="text-gray-900 font-bold ml-2">Bestseller</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center lg:-translate-y-12 relative z-20">
            <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl shadow-gray-200/50 border border-white">
              <div className="text-[#E11D48]/5 text-[150px] font-serif font-bold leading-none absolute -top-16 -left-4 select-none">
                01
              </div>

              <h3 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4 relative z-10">
                {cottages[0].title}
              </h3>
              <span className="text-[#E11D48] font-medium tracking-widest text-sm uppercase mb-6 block">
                {cottages[0].subtitle}
              </span>

              <p className="text-gray-600 leading-relaxed mb-8 relative z-10">
                {cottages[0].desc}
              </p>

              <div className="flex flex-wrap gap-4 mb-10 relative z-10">
                {cottages[0].specs.map((spec, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-sm text-gray-700 font-medium"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#E11D48]"></div>
                    {spec}
                  </div>
                ))}
              </div>

              <Link
                href="/oferta/domek-4"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-full hover:bg-[#E11D48] transition-all duration-300 shadow-lg hover:shadow-[#E11D48]/30 hover:-translate-y-1 font-medium text-sm uppercase tracking-widest"
              >
                Szczegóły <IoHeart size={18} className="fill-current" />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 lg:order-1 flex flex-col justify-center lg:-translate-y-12 relative z-20">
            <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl shadow-gray-200/50 border border-white text-left">
              <div className="text-[#E11D48]/5 text-[150px] font-serif font-bold leading-none absolute -top-16 -right-4 select-none">
                02
              </div>

              <h3 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4 relative z-10">
                {cottages[1].title}
              </h3>
              <span className="text-[#E11D48] font-medium tracking-widest text-sm uppercase mb-6 block">
                {cottages[1].subtitle}
              </span>

              <p className="text-gray-600 leading-relaxed mb-8 relative z-10">
                {cottages[1].desc}
              </p>

              <div className="flex flex-wrap gap-4 mb-10 relative z-10">
                {cottages[1].specs.map((spec, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-sm text-gray-700 font-medium"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#E11D48]"></div>
                    {spec}
                  </div>
                ))}
              </div>

              <Link
                href="/oferta/domek-6"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-full hover:bg-[#E11D48] transition-all duration-300 shadow-lg hover:shadow-[#E11D48]/30 hover:-translate-y-1 font-medium text-sm uppercase tracking-widest"
              >
                Szczegóły <IoHeart size={18} className="fill-current" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 lg:order-2 relative h-[600px] lg:h-[700px] rounded-[3rem] overflow-hidden shadow-xl shadow-gray-200">
            <img
              src={cottages[1].image}
              alt={cottages[1].title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
