import { ArrowDown } from "lucide-react";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 bg-[#050A0F] overflow-hidden  select-none"
    >

      {/* Subtle Radial Overlay for Depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,230,255,0.05),transparent_60%)] z-0" />

      {/* Content */}
      <div className="container max-w-4xl mx-auto text-center relative z-10">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            <span className="text-[#EAEAEA] opacity-0 animate-fade-in">
              Hi, I'm
            </span>

            <span className="ml-3 bg-linear-to-r from-[#00E6FF] to-[#00F7FF] bg-clip-text text-transparent opacity-0 animate-fade-in-delay-1">
              Ayush
            </span>

            <span className="ml-3 bg-linear-to-r from-[#00E6FF] to-[#0099FF] bg-clip-text text-transparent opacity-0 animate-fade-in-delay-2">
              Chaudhary
            </span>
          </h1>

          <p className="text-lg md:text-xl text-[#9CA3AF] max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3 leading-relaxed">
            Full-stack developer building scalable systems, AI-powered workflows,
            and high-performance production applications.
          </p>

          <div className="pt-6 opacity-0 animate-fade-in-delay-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full 
              bg-[#00E6FF]
              text-black font-semibold
              transition-all duration-300 
              hover:scale-105 
              hover:bg-[#00F7FF]
              hover:shadow-[0_0_24px_rgba(0,230,255,0.6)]"
            >
              View My Work
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce z-10">
        <span className="text-sm text-[#6B7280] mb-2">Scroll</span>
        <ArrowDown className="h-5 w-5 text-[#00E6FF]" />
      </div>
    </section>
  );
};