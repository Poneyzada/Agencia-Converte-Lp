import React from 'react';
import { siteConfig } from '../config/siteConfig';
import isabelaImg from '../assets/converte+isabela.webp';
import joaoImg from '../assets/converte+foto-hero.webp';

export default function FoundersSection() {
  const founders = [
    {
      name: "Isabela Laud",
      role: "Branding e comunicação",
      bio: "Posicionamento, copy, roteiros e consultoria de imagem, para a marca criar desejo e testar qual argumento vende mais.",
      image: isabelaImg
    },
    {
      name: "João Paulo",
      role: "Estratégia de tráfego",
      bio: "Arquitetura de tráfego no Meta e no Google Ads, funil de campanhas por etapa da jornada e leitura das métricas.",
      image: joaoImg
    }
  ];

  return (
    <section id="equipe" className="relative bg-[#0B1426] border-t border-[#141E33] py-16 sm:py-24 lg:py-28 overflow-hidden">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-9 sm:gap-11">
        
        {/* Header */}
        <div className="flex flex-col gap-3.5 max-w-[680px]">
          <span className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#FF5823]">
            Quem está por trás da Avance+
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white leading-tight">
            Estratégia, criatividade e performance <span className="text-[#FF5823]">trabalhando juntas</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A3ABBD] leading-relaxed">
            Unimos o posicionamento que constrói desejo com a inteligência de dados que escala as vendas. Uma agência próxima, sem intermediários e com execução direta dos fundadores.
          </p>
        </div>

        {/* 2 Founders Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {founders.map((founder, idx) => (
            <div 
              key={idx}
              className="flex flex-col gap-4 rounded-[22px] p-6 bg-[#0E172B] border border-[#22304F] shadow-xl hover:border-[#FF5823]/40 transition-colors"
            >
              {/* Photo Box */}
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-b from-[#1A2540] to-[#111B31] border border-[#22304F] flex items-center justify-center relative">
                <img 
                  src={founder.image} 
                  alt={founder.name} 
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Name & Role */}
              <div className="flex justify-between items-baseline gap-4 border-t border-[#22304F] pt-3.5">
                <h3 className="font-bold text-xl sm:text-2xl text-white tracking-tight">
                  {founder.name}
                </h3>
                <span className="text-xs sm:text-sm text-[#7C869C] font-medium shrink-0">
                  {founder.role}
                </span>
              </div>

              {/* Bio */}
              <p className="text-sm sm:text-base text-[#A3ABBD] leading-relaxed">
                {founder.bio}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
