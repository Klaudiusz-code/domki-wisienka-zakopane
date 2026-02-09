import React from "react";
import { IoStar, IoShieldCheckmark, IoLockClosed } from "react-icons/io5";

const features = [
  {
    id: 1,
    icon: <IoStar />,
    title: "Zweryfikowane",
    desc: "Tysiące szczerych opinii. Jesteśmy miejscem, do którego goście wracają.",
  },
  {
    id: 2,
    icon: <IoShieldCheckmark />,
    title: "Czystość",
    desc: "Hotelowy standard sprzątania. Nowa pościel i ręczniki dla każdego.",
  },
  {
    id: 3,
    icon: <IoLockClosed />,
    title: "Bezpieczeństwo",
    desc: "Monitorowany teren i prywatny parking. Dzieci mogą się bezpiecznie bawić.",
  },
];

export default function Features() {
  return (
    <section className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="inline-block py-1.5 px-4 rounded-full bg-rose-50 text-rose-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            Gwarancja jakości
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-6 tracking-tight">
            Dlaczego nam{" "}
            <span className="text-rose-500 italic">zawierzysz</span>?
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
            Dbamy o każdy detal, abyś czuł się bezpiecznie i komfortowo.
          </p>
        </div>

        <div className="relative hidden md:block">
          <div className="absolute top-1/2 left-0 w-full h-px bg-gray-100 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-3 gap-8 relative z-10">
            {features.map((f, i) => (
              <div
                key={i}
                className="group flex flex-col items-center text-center"
              >
                <div className="mb-8 relative">
                  <div className="w-20 h-20 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 text-4xl font-serif font-bold z-10 group-hover:scale-105 group-hover:bg-white group-hover:shadow-xl group-hover:shadow-rose-100 transition-all duration-500">
                    0{f.id}
                  </div>

                  <div className="absolute top-1/2 left-24 w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full w-0 bg-rose-400 group-hover:w-full transition-all duration-700" />
                  </div>
                </div>

                <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mb-6 text-2xl group-hover:bg-rose-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                  {React.cloneElement(f.icon, { size: 26 })}
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 uppercase tracking-wide">
                    {f.title}
                  </h3>
                  <p className="text-gray-500 font-light leading-relaxed max-w-xs mx-auto">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="block md:hidden space-y-12 relative">
          <div className="absolute top-0 left-8 bottom-0 w-px bg-rose-100 z-0" />

          {features.map((f, i) => (
            <div key={i} className="relative z-10 pl-20">
              <div className="absolute left-0 top-0 w-16 h-16 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 text-2xl font-serif font-bold">
                0{f.id}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                {React.cloneElement(f.icon, {
                  size: 20,
                  className: "text-rose-400",
                })}
                {f.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 pt-8 border-t border-gray-100 flex justify-center items-center gap-8 text-gray-400 text-sm font-medium">
          <div className="flex items-center gap-2">
            <IoShieldCheckmark className="text-rose-400" />
            <span>Bezpieczna płatność</span>
          </div>
          <div className="w-px h-3 bg-gray-100"></div>
          <div className="flex items-center gap-2">
            <IoStar className="text-rose-400" />
            <span>Szczere opinie</span>
          </div>
        </div>
      </div>
    </section>
  );
}
