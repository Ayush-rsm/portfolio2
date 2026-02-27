import { ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-[#050A0F] border-t border-cyan-500/10 mt-12 flex flex-wrap justify-between items-center text-[#EAEAEA]">

      <p className="text-sm text-[#9CA3AF]">
        &copy; {new Date().getFullYear()} Ayush_rsm. All rights reserved.
      </p>

      <a
        href="#hero"
        className="p-2 rounded-full bg-cyan-500/10 
                   text-[#00E6FF]
                   transition-all duration-300
                   hover:bg-[#00E6FF]
                   hover:text-black
                   hover:shadow-[0_0_15px_rgba(0,230,255,0.4)]
                   hover:scale-110"
      >
        <ArrowUp size={20} />
      </a>

    </footer>
  );
};