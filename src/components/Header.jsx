import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Header({ onOpenICP }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Resultados', href: '#resultados' },
    { name: 'Método', href: '#metodo' },
    { name: 'Processo', href: '#processo' },
    { name: 'Para quem é', href: '#para-quem' }
  ];

  const cleanPhone = (num) => num ? num.replace(/\D/g, '') : siteConfig.whatsappNumber;

  return (
    <header className="sticky top-0 z-40 bg-[#060B16]/95 backdrop-blur-md border-b border-[#141E33] transition-all">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <a 
          href="#inicio" 
          aria-label="Avance+ início" 
          className="inline-flex items-baseline text-white no-underline font-bold text-[21px] sm:text-[23px] tracking-[0.07em] group"
        >
          <svg 
            viewBox="44 30 71 67" 
            aria-hidden="true" 
            style={{ width: '0.78em', height: '0.74em', marginRight: '0.05em' }}
            className="fill-white group-hover:fill-[#FF5823] transition-colors shrink-0"
          >
            <path d="M78 30H82L115 97H94L70 45Z M65 55L69 57L50 97H44Z" />
          </svg>
          <span>VANCE</span>
          <span className="text-[#FF5823]">+</span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Principal" className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[#C9CDD6] hover:text-[#FF5823] transition-colors font-sans"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTAs */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="#diagnostico"
            className="btn-cta inline-flex items-center justify-center min-h-[42px] px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-bold tracking-tight shadow-lg"
          >
            <span>Agendar diagnóstico</span>
          </a>

          <button
            type="button"
            onClick={onOpenICP}
            className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-4 py-2 border border-[#C9CDD6]/50 hover:border-[#FF5823] text-white hover:text-[#FF5823] rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>WhatsApp</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-white"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#060B16] border-b border-[#141E33] px-6 py-4 space-y-3 animate-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col space-y-2.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#C9CDD6] hover:text-[#FF5823] py-1 text-sm font-medium border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenICP();
              }}
              className="text-[#FF5823] py-1 text-sm font-bold flex items-center gap-1 text-left cursor-pointer"
            >
              <span>Falar no WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
