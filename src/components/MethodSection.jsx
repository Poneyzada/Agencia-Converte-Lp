import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function MethodSection() {
  const steps = siteConfig.methodSteps || [];
  const [openIdx, setOpenIdx] = useState(0); // Default open first step for great UX

  const toggleStep = (idx) => {
    setOpenIdx(openIdx === idx ? -1 : idx);
  };

  return (
    <section id="metodo" className="relative py-16 sm:py-24 lg:py-28 overflow-hidden">
      
      {/* Subtle Glow */}
      <div 
        aria-hidden="true" 
        className="absolute -right-[10%] top-[80px] w-[800px] h-[600px] bg-[radial-gradient(closest-side,rgba(232,70,30,0.12),rgba(232,70,30,0)_75%)] pointer-events-none" 
      />

      <div className="relative max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-9 sm:gap-11">
        
        {/* Header */}
        <div className="flex flex-col gap-3.5 max-w-[680px]">
          <span className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#FF5823]">
            O método
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white leading-tight">
            Conheça o método <span className="text-[#FF5823]">Autoridade Antes do Tráfego</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A3ABBD]">
            Antes de acelerar os investimentos, é preciso construir uma marca capaz de transmitir confiança, despertar desejo e transformar atenção em oportunidades de venda.
          </p>
        </div>

        {/* Steps List (Accordion Cards) */}
        <div className="flex flex-col gap-3.5">
          {steps.map((st, i) => {
            const isOpen = openIdx === i;

            return (
              <div 
                key={st.num}
                className="rounded-2xl border border-[#22304F] bg-gradient-to-b from-[#101A30] to-[#0A1222] overflow-hidden transition-all duration-300"
              >
                {/* Header Button */}
                <button
                  type="button"
                  onClick={() => toggleStep(i)}
                  className="w-full min-h-[88px] sm:min-h-[96px] p-5 sm:p-7 bg-transparent border-none flex items-center gap-4 sm:gap-7 text-left cursor-pointer group"
                >
                  <span className="shrink-0 font-bold text-sm sm:text-base text-[#FF5823]">
                    {st.num}
                  </span>

                  <span className="shrink-0 w-20 sm:w-28 font-bold text-xs sm:text-sm tracking-[0.14em] uppercase text-[#C9CDD6]">
                    {st.name}
                  </span>

                  <span className="flex-1 font-semibold text-base sm:text-lg lg:text-xl text-white leading-snug">
                    {st.question}
                  </span>

                  <div className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#2A3A60] group-hover:border-[#FF5823] flex items-center justify-center text-[#FF5823] transition-colors">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {/* Collapsible Content */}
                {isOpen && (
                  <div className="px-5 sm:px-8 pb-7 pt-5 border-t border-[#1A2540] flex flex-wrap gap-6 sm:gap-10 animate-in fade-in-50 duration-200">
                    
                    {/* Mecanismos */}
                    <div className="flex-[3_1_400px] flex flex-col gap-2">
                      <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7C869C] mb-1">
                        Mecanismos
                      </span>
                      <div className="space-y-2">
                        {st.items.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-[#E4E6EC] leading-relaxed">
                            <span className="text-[#FF5823] font-bold shrink-0 mt-0.5">+</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Objetivo */}
                    <div className="flex-[2_1_260px] self-start rounded-xl p-5 bg-[#FF5823]/[0.06] border border-[#FF5823]/35 flex flex-col gap-1.5">
                      <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF5823]">
                        Objetivo
                      </span>
                      <p className="text-sm text-[#E4E6EC] leading-relaxed font-medium">
                        {st.goal}
                      </p>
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
