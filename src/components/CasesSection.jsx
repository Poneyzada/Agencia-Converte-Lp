import React, { useState } from 'react';
import { Eye, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

// Import assets
import madreAntes from '../assets/madre-reina-antes.jpg';
import madreDepois from '../assets/madre-reina-depois.jpg';
import brincotecaAntes from '../assets/brincoteca-antes.jpg';
import brincotecaDepois from '../assets/brincoteca-depois.jpg';
import celiaPrint from '../assets/depoimento-converte+.webp';

const imageMap = {
  'madre-reina-antes.jpg': madreAntes,
  'madre-reina-depois.jpg': madreDepois,
  'brincoteca-antes.jpg': brincotecaAntes,
  'brincoteca-depois.jpg': brincotecaDepois,
  'depoimento-converte+.webp': celiaPrint
};

export default function CasesSection() {
  const cases = siteConfig.cases || [];
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [selectedZoomImg, setSelectedZoomImg] = useState(null);

  const curCase = cases[activeTabIdx] || cases[0];
  const imgA = imageMap[curCase.imgA];
  const imgD = imageMap[curCase.imgD];

  return (
    <section id="resultados" className="relative bg-[#0B1426] border-y border-[#141E33] py-16 sm:py-24 lg:py-28 overflow-hidden">
      
      {/* Background Glow */}
      <div 
        aria-hidden="true" 
        className="absolute -left-[12%] top-[120px] w-[760px] h-[600px] bg-[radial-gradient(closest-side,rgba(70,110,200,0.18),rgba(70,110,200,0)_72%)] pointer-events-none" 
      />

      <div className="relative max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-9 sm:gap-11">
        
        {/* Section Header */}
        <div className="flex flex-col gap-3.5 max-w-[680px]">
          <span className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#FF5823]">
            Resultados do método
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white leading-tight">
            O que muda quando sua marca aplica o método <span className="text-[#FF5823]">Autoridade Antes do Tráfego?</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A3ABBD]">
            Escolha o nicho e veja o antes e depois de quem aplicou o método.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3" role="tablist">
          <span className="text-xs sm:text-sm text-[#7C869C] mr-1 hidden sm:inline">
            Cases por segmento:
          </span>
          {cases.map((c, idx) => {
            const isSelected = activeTabIdx === idx;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTabIdx(idx)}
                className={`min-h-[42px] px-5 rounded-full font-medium text-xs sm:text-sm transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white text-[#0B1426] font-semibold shadow-md border border-white'
                    : 'bg-transparent border border-[#2A3A60] text-[#C9CDD6] hover:text-white hover:border-white/30'
                }`}
              >
                {c.tab}
              </button>
            );
          })}
        </div>

        {/* Current Case Details */}
        <div className="flex flex-col gap-6" role="tabpanel">
          
          {/* Images Showcase: 2-Column Antes/Depois OR Single Centered Print */}
          {imgA && imgD ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Antes */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#A3ABBD]">
                  {curCase.labelA}
                </span>
                <div 
                  onClick={() => setSelectedZoomImg(imgA)}
                  className="relative rounded-2xl overflow-hidden border border-dashed border-[#2A3A60] bg-[#0A1222] group cursor-pointer aspect-[16/9] flex items-center justify-center"
                >
                  <img 
                    src={imgA} 
                    alt={curCase.imgAAlt} 
                    className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent flex items-center justify-center transition-colors">
                    <div className="px-3 py-1.5 rounded-full bg-black/70 text-white text-xs font-medium flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye className="w-3.5 h-3.5 text-[#FF5823]" />
                      <span>Ver ampliado</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Depois */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF5823]">
                  {curCase.labelD}
                </span>
                <div 
                  onClick={() => setSelectedZoomImg(imgD)}
                  className="relative rounded-2xl overflow-hidden border-[1.5px] border-[#FF5823] bg-[#0A1222] shadow-[0_0_50px_-15px_rgba(255,88,35,0.45)] group cursor-pointer aspect-[16/9] flex items-center justify-center"
                >
                  <img 
                    src={imgD} 
                    alt={curCase.imgDAlt} 
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent flex items-center justify-center transition-colors">
                    <div className="px-3 py-1.5 rounded-full bg-black/75 text-white text-xs font-bold flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye className="w-3.5 h-3.5 text-[#FF5823]" />
                      <span>Ver ampliado</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          ) : imgD ? (
            <div className="flex flex-col items-center gap-2.5">
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF5823]">
                {curCase.labelD}
              </span>
              <div 
                onClick={() => setSelectedZoomImg(imgD)}
                className="relative w-full max-w-sm rounded-2xl overflow-hidden border-[1.5px] border-[#FF5823] bg-[#0A1222] shadow-[0_0_50px_-15px_rgba(255,88,35,0.45)] group cursor-pointer"
              >
                <img 
                  src={imgD} 
                  alt={curCase.imgDAlt} 
                  className="w-full h-auto max-h-[520px] object-contain mx-auto"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent flex items-center justify-center transition-colors">
                  <div className="px-3 py-1.5 rounded-full bg-black/75 text-white text-xs font-bold flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye className="w-3.5 h-3.5 text-[#FF5823]" />
                    <span>Ver ampliado</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* Big Highlight Box */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-8 rounded-2xl p-5 sm:p-7 bg-gradient-to-b from-[#121D36] to-[#0B1426] border border-[#22304F]">
            <div className="flex flex-col gap-1 min-w-[140px]">
              <span className="text-xs tracking-[0.14em] uppercase text-[#7C869C]">
                {curCase.segment}
              </span>
              <span className="font-bold text-xl sm:text-2xl text-white tracking-tight">
                {curCase.name}
              </span>
            </div>

            <div className="text-4xl sm:text-6xl font-bold tracking-tight text-[#FF5823] leading-none">
              {curCase.big}
            </div>

            <p className="flex-1 min-w-[260px] text-sm sm:text-base text-[#C9CDD6] leading-relaxed">
              {curCase.bigLabel}
            </p>
          </div>

          {/* 3 Analysis Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div className="rounded-2xl p-5 sm:p-6 bg-[#0C1424] border border-[#1A2540] flex flex-col gap-2">
              <span className="text-xs tracking-[0.14em] uppercase text-[#7C869C] font-semibold">
                Antes
              </span>
              <p className="text-sm text-[#C9CDD6] leading-relaxed">
                {curCase.before}
              </p>
            </div>

            <div className="rounded-2xl p-5 sm:p-6 bg-[#0C1424] border border-[#1A2540] flex flex-col gap-2">
              <span className="text-xs tracking-[0.14em] uppercase text-[#7C869C] font-semibold">
                O que fizemos
              </span>
              <p className="text-sm text-[#C9CDD6] leading-relaxed">
                {curCase.did}
              </p>
            </div>

            <div className="rounded-2xl p-5 sm:p-6 bg-[#0C1424] border border-[#3A2A26] flex flex-col gap-2">
              <span className="text-xs tracking-[0.14em] uppercase text-[#FF5823] font-semibold">
                O que isso ensina
              </span>
              <p className="text-sm text-[#C9CDD6] leading-relaxed">
                {curCase.lesson}
              </p>
            </div>
          </div>

          {/* Trust Footer */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-6 pt-4 border-t border-[#22304F] text-xs sm:text-sm text-[#7C869C]">
            <span className="tracking-[0.12em] uppercase font-semibold">
              Marcas que aplicaram o método:
            </span>
            <span className="font-semibold text-[#A3ABBD]">Madre Reina</span>
            <span>·</span>
            <span className="font-semibold text-[#A3ABBD]">Brincoteca</span>
            <span>·</span>
            <span className="font-semibold text-[#A3ABBD]">Clínica Dra. Célia</span>
          </div>

        </div>

      </div>

      {/* Lightbox Zoom Modal */}
      {selectedZoomImg && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedZoomImg(null)}
        >
          <div className="relative max-w-4xl max-h-[92vh] overflow-auto rounded-2xl border border-white/20 bg-[#171920] p-2 shadow-2xl">
            <button
              onClick={() => setSelectedZoomImg(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/80 hover:bg-black text-white border border-white/20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img 
              src={selectedZoomImg} 
              alt="Print Ampliado" 
              className="w-full h-auto rounded-xl object-contain max-h-[85vh]"
            />
          </div>
        </div>
      )}

    </section>
  );
}
