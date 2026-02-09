import Link from "next/link";
import { IoCallOutline, IoMailOutline } from "react-icons/io5";

export default function TopBar() {
  return (
    <div className="bg-[#4C0519] text-white text-[11px] font-bold tracking-[0.1em] uppercase py-2 px-0 hidden md:flex justify-between border-b border-white/10">
      <div className="max-w-7xl mx-auto w-full flex justify-between px-8">
        <div className="flex items-center gap-6">
          <span className="text-[#FECDD3] tracking-[0.2em]">
            Zakopane • 5 min do Krupówek
          </span>
        </div>

        <div className="flex items-center gap-8">
          <a
            href="tel:+48509205265"
            className="flex items-center gap-2 hover:text-[#FECDD3] transition-colors"
          >
            <IoCallOutline size={12} /> 509 205 265
          </a>
          <a
            href="mailto:taternik@poczta.fm"
            className="flex items-center gap-2 hover:text-[#FECDD3] transition-colors"
          >
            <IoMailOutline size={12} /> taternik@poczta.fm
          </a>
        </div>
      </div>
    </div>
  );
}
