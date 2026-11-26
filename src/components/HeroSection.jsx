import React from 'react';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function HeroSection({ onOpenICP }) {
  const { hero } = siteConfig;

  return (
    <section id="inicio" className="relative overflow-hidden pt-12 pb-16 sm:py-20 lg:py-28">
      
      {/* Background Radial Glows */}
      <div 
        aria-hidden="true" 
        className="absolute -left-[10%] -top-[220px] w-[900px] h-[700px] bg-[radial-gradient(closest-side,rgba(70,110,200,0.26),rgba(70,110,200,0)_70%)] pointer-events-none" 
      />
      <div 
        aria-hidden="true" 
        className="absolute right-[2%] top-[40px] w-[640px] h-[640px] bg-[radial-gradient(closest-side,rgba(232,70,30,0.22),rgba(232,70,30,0)_72%)] pointer-events-none" 
      />

      {/* Background Monogram Watermark */}
      <svg 
        viewBox="44 30 71 67" 
        aria-hidden="true" 
        className="absolute -right-[60px] top-[40px] w-[500px] h-[480px] sm:w-[620px] sm:h-[585px] pointer-events-none opacity-[0.035] select-none"
      >
        <path d="M78 30H82L115 97H94L70 45Z M65 55L69 57L50 97H44Z" fill="#FFFFFF" />
      </svg>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[820px] flex flex-col gap-6 sm:gap-7">
          
          {/* Kicker */}
          <span className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#FF5823]">
            {hero.kicker}
          </span>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08] sm:leading-[1.05]">
            {hero.headlinePre}
            <span className="text-[#FF5823]">{hero.headlineAccent}</span>
            {hero.headlinePost}
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg lg:text-[19px] text-[#C9CDD6] max-w-[48ch] leading-relaxed">
            {hero.description}
          </p>

          {/* Metric Highlight Pill */}
          <div className="inline-flex items-center gap-2.5 self-start py-2 px-3.5 rounded-full bg-white/[0.04] border border-[#22304F] text-xs sm:text-sm text-[#C9CDD6] max-w-full">
            <TrendingUp className="w-4 h-4 text-[#FF5823] shrink-0" />
            <span className="truncate">
              Madre Reina: de R$ 540 mil para <strong className="font-bold text-white">R$ 930 mil</strong> em faturamento em um mês
            </span>
          </div>

          {/* Action Button & Subtext */}
          <div className="flex flex-wrap items-center gap-3.5 sm:gap-6 pt-2">
            <a
              href="#diagnostico"
              className="btn-cta inline-flex items-center gap-2.5 min-h-[52px] sm:min-h-[56px] px-6 sm:px-8 rounded-xl text-sm sm:text-base font-bold whitespace-nowrap shadow-xl"
            >
              <span>{hero.ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <span className="text-xs sm:text-sm text-[#7C869C]">
              {hero.guaranteeText}
            </span>
          </div>

        </div>
      </div>

    </section>
  );
}
