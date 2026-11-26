import React from 'react';
import { ArrowUp, Lock } from 'lucide-react';

export default function Footer({ onOpenCRM }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#03070F] border-t border-[#141E33] pt-14 pb-28 text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-7">
        
        {/* Giant Monogram Typography */}
        <div className="inline-flex items-baseline font-bold text-5xl sm:text-7xl lg:text-[110px] leading-none tracking-[0.04em] select-none">
          <svg 
            viewBox="44 30 71 67" 
            aria-hidden="true" 
            style={{ width: '0.78em', height: '0.74em', marginRight: '0.04em' }}
            className="fill-white shrink-0"
          >
            <path d="M78 30H82L115 97H94L70 45Z M65 55L69 57L50 97H44Z" />
          </svg>
          <span>VANCE</span>
          <span className="text-[#FF5823]">+</span>
        </div>

        {/* Info & Copyright Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#7C869C] border-t border-[#141E33] pt-5">
          <span>Agência de performance, tráfego pago e branding</span>
          
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} Avance+. Todos os direitos reservados.</span>
            
            {/* Discreet Admin CRM Access */}
            <button
              onClick={onOpenCRM}
              className="inline-flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#FF5823] transition-colors px-2 py-0.5 rounded bg-white/5 border border-white/10 cursor-pointer"
              title="Área Administrativa de Leads (CRM)"
            >
              <Lock className="w-3 h-3 text-[#FF5823]" />
              <span>Painel CRM</span>
            </button>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-[#C9CDD6] hover:text-white transition-all flex items-center gap-1.5 cursor-pointer ml-auto sm:ml-0"
          >
            <span>Topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
