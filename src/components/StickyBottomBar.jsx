import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function StickyBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#060B16]/95 backdrop-blur-md border-t border-[#FF5823] shadow-[0_-20px_40px_-20px_rgba(0,0,0,0.8)] py-3 px-4 sm:px-6">
      <div className="max-w-[1040px] mx-auto flex flex-wrap items-center justify-between gap-3 sm:gap-5">
        <span className="font-medium text-xs sm:text-base text-white truncate">
          Autoridade antes do tráfego começa com um diagnóstico
        </span>
        <a
          href="#diagnostico"
          className="btn-cta inline-flex items-center gap-2 min-h-[44px] px-5 sm:px-6 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap shadow-md ml-auto"
        >
          <span>Quero agendar</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
