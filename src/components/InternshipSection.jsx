import React from "react";

export const InternshipSection = () => {
  return (
    <section
      id="internship"
      className="relative py-24 px-4 bg-[#050A0F] text-[#EAEAEA]  select-none"
    >
      <div className="container mx-auto max-w-5xl">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          My{" "}
          <span className="text-[#00E6FF] drop-shadow-[0_0_1px_rgba(0,230,255,0.6)]">
            Internship
          </span>
        </h2>

        <p className="text-center text-[#9CA3AF] mb-16 max-w-2xl mx-auto">
          Professional experience building production-grade Shopify applications,
          scalable APIs, and AI-powered automation workflows.
        </p>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 top-0 -translate-x-1/2 w-0.5 h-full bg-cyan-500/20"></div>

          {/* Timeline Item */}
          <div className="relative flex flex-col md:flex-row items-start md:items-center">

            {/* Left Side (Date) */}
            <div className="w-full md:w-1/2 md:pr-10 md:text-right mb-6 md:mb-0">
              <p className="text-sm text-[#9CA3AF]">
                July 2025 – Sept 2025
              </p>
            </div>

            {/* Timeline Dot */}
            <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-5 h-5 
                            bg-[#00E6FF] rounded-full 
                            border-4 border-[#050A0F] 
                            shadow-[0_0_20px_rgba(0,230,255,0.6)]">
            </div>

            {/* Right Side (Card) */}
            <div className="w-full md:w-1/2 md:pl-10">
              <div
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-8
                           border border-white/10
                           transition-all duration-500
                           hover:border-cyan-400/40
                           hover:-translate-y-2
                           hover:shadow-[0_0_40px_rgba(0,230,255,0.25)]"
              >
                <h3 className="text-xl font-semibold mb-1">
                  Full Stack SDE Intern
                </h3>

                <p className="text-[#00E6FF] text-sm mb-4">
                  HopDesk Technologies
                </p>

                <ul className="text-[#9CA3AF] text-sm space-y-3 list-disc pl-5 leading-relaxed">
                  <li>
                    Developed a Shopify embedded app to auto-generate AI-powered
                    alt text for 500+ product images using Gemini APIs.
                  </li>

                  <li>
                    Built 10+ full-stack React components using Shopify Polaris
                    and App Bridge inside Shopify Admin.
                  </li>

                  <li>
                    Implemented REST & GraphQL APIs for authentication, store
                    settings, and secure API handling.
                  </li>

                  <li>
                    Contributed across frontend UI, backend logic, and Shopify
                    Admin API communication.
                  </li>
                </ul>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default InternshipSection;