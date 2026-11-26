import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function ProcessSection() {
  const phases = siteConfig.processPhases || [];
  const [openIdx, setOpenIdx] = useState(0); // Default open first

  const togglePhase = (idx) => {
    setOpenIdx(openIdx === idx ? -1 : idx);
  };

  return (
    <section id="processo" className="relative bg-[#0B1426] border-y border-[#141E33] py-16 sm:py-24 lg:py-28 overflow-hidden">
      <div className="relative max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-9 sm:gap-11">
        
        {/* Header */}
        <div className="flex flex-col gap-3.5 max-w-[680px]">
          <span className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#FF5823]">
            Como funciona na prática
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white leading-tight">
            Da estratégia à execução: como conduzimos o seu <span className="text-[#FF5823]">crescimento</span>
          </h2>
        </div>

        {/* Phases Accordions */}
        <div className="flex flex-col gap-3.5">
          {phases.map((ph, i) => {
            const isOpen = openIdx === i;

            return (
              <div
                key={i}
                className="rounded-2xl border border-[#22304F] bg-gradient-to-b from-[#121D36] to-[#0B1426] overflow-hidden transition-all duration-300"
              >
                {/* Header Button */}
                <button
                  type="button"
                  onClick={() => togglePhase(i)}
                  className="w-full min-h-[88px] sm:min-h-[96px] p-5 sm:p-7 bg-transparent border-none flex flex-wrap items-center gap-3 sm:gap-6 text-left cursor-pointer group"
                >
                  <span className="shrink-0 inline-flex items-center min-h-[32px] px-3.5 rounded-full bg-[#1A2540] text-[#C9CDD6] text-xs font-semibold tracking-wider uppercase">
                    {ph.when}
                  </span>

                  <div className="flex-1 min-w-[280px] flex flex-col gap-1">
                    <span className="font-semibold text-base sm:text-lg lg:text-xl text-white leading-snug">
                      {ph.title}
                    </span>
                    <span className="font-normal text-xs sm:text-sm text-[#A3ABBD]">
                      {ph.short}
                    </span>
                  </div>

                  <div className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#2A3A60] group-hover:border-[#FF5823] flex items-center justify-center text-[#FF5823] transition-colors">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {/* Collapsible Content */}
                {isOpen && (
                  <div className="border-t border-[#1A2540] px-5 sm:px-8 py-6 sm:py-7 flex flex-col gap-2 animate-in fade-in-50 duration-200">
                    <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF5823] mb-2">
                      Você recebe
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                      {ph.items.map((it, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-[#E4E6EC]">
                          <span className="text-[#FF5823] font-bold shrink-0 mt-0.5">+</span>
                          <span>{it}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
