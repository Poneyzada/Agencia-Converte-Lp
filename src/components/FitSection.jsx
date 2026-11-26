import React from 'react';
import { Check, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function FitSection() {
  const { forYou, notForYou } = siteConfig.fitComparison;

  return (
    <section id="para-quem" className="relative py-16 sm:py-24 lg:py-28 overflow-hidden">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-9 sm:gap-11">
        
        {/* Header */}
        <div className="flex flex-col gap-3.5 max-w-[680px]">
          <span className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#FF5823]">
            Para quem é
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white leading-tight">
            Nossa estratégia é para marcas que estão prontas para crescer com <span className="text-[#FF5823]">direção</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A3ABBD] leading-relaxed">
            O método Autoridade Antes do Tráfego foi pensado para negócios que entendem que crescimento não depende apenas de aumentar o investimento em anúncios, mas de construir uma estrutura capaz de transformar atenção em vendas.
          </p>
        </div>

        {/* 2 Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          
          {/* Card: É PARA MARCAS QUE */}
          <div className="rounded-[20px] p-6 sm:p-7 bg-gradient-to-b from-[#121D36] to-[#0B1426] border border-[#2A3A60] flex flex-col">
            <span className="font-bold text-base sm:text-lg text-white pb-3.5">
              É para marcas que:
            </span>

            <div className="divide-y divide-[#22304F]">
              {forYou.map((item, idx) => (
                <div key={idx} className="py-3.5 flex items-start gap-3.5">
                  <div className="w-5 h-5 rounded-full bg-[#FF5823]/15 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#FF5823] stroke-[3]" />
                  </div>
                  <span className="text-sm sm:text-base text-[#E4E6EC] leading-relaxed">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Card: NÃO É PARA QUEM */}
          <div className="rounded-[20px] p-6 sm:p-7 bg-[#080E1B] border border-[#1A2540] flex flex-col">
            <span className="font-bold text-base sm:text-lg text-[#C9CDD6] pb-3.5">
              Não é para quem:
            </span>

            <div className="divide-y divide-[#1A2540]">
              {notForYou.map((item, idx) => (
                <div key={idx} className="py-3.5 flex items-start gap-3.5">
                  <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5 text-[#7C869C] stroke-[2.5]" />
                  </div>
                  <span className="text-sm sm:text-base text-[#A3ABBD] leading-relaxed">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
