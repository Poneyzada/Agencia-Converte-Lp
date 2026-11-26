import React, { useState } from 'react';
import TopNoticeBar from './components/TopNoticeBar';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CasesSection from './components/CasesSection';
import MethodSection from './components/MethodSection';
import ProcessSection from './components/ProcessSection';
import FitSection from './components/FitSection';
import DiagnosticFormSection from './components/DiagnosticFormSection';
import FoundersSection from './components/FoundersSection';
import Footer from './components/Footer';
import StickyBottomBar from './components/StickyBottomBar';
import ICPModal from './components/ICPModal';
import AdminCRMModal from './components/AdminCRMModal';
import { siteConfig } from './config/siteConfig';

export default function App() {
  const [whatsappNumber] = useState(siteConfig.whatsappNumber);
  const [icpModalOpen, setIcpModalOpen] = useState(false);
  const [crmModalOpen, setCrmModalOpen] = useState(false);

  const handleOpenICP = () => setIcpModalOpen(true);
  const handleCloseICP = () => setIcpModalOpen(false);

  const handleOpenCRM = () => setCrmModalOpen(true);
  const handleCloseCRM = () => setCrmModalOpen(false);

  return (
    <div className="min-h-screen bg-[#060B16] text-white flex flex-col font-sans selection:bg-[#FF5823] selection:text-white pb-14">
      
      {/* 1. Aviso do Topo */}
      <TopNoticeBar />

      {/* 2. Header Navbar */}
      <Header onOpenICP={handleOpenICP} />

      {/* Main Page Sections — Estrutura G4 Autoridade Antes do Tráfego */}
      <main className="flex-grow">
        {/* 3. Hero Section */}
        <HeroSection onOpenICP={handleOpenICP} />

        {/* 4. Resultados do Método (Cases com abas e antes/depois reais) */}
        <CasesSection />

        {/* 5. O Método (4 Passos com acordeom e mecanismos) */}
        <MethodSection />

        {/* 6. Como Funciona na Prática (Processo em semanas) */}
        <ProcessSection />

        {/* 7. Para Quem É / Não É */}
        <FitSection />

        {/* 8. Diagnóstico Estratégico (Formulário completo com envio para Sheets + CRM + WhatsApp) */}
        <DiagnosticFormSection />

        {/* 9. Quem Está por Trás da Avance+ (Isabela Laud & João Paulo) */}
        <FoundersSection />
      </main>

      {/* 10. Rodapé com Monograma e Acesso ao Painel CRM */}
      <Footer onOpenCRM={handleOpenCRM} />

      {/* 11. Barra Fixa no Rodapé */}
      <StickyBottomBar />

      {/* 12. Modal Diagnóstico Rápido Alternativo */}
      <ICPModal
        isOpen={icpModalOpen}
        onClose={handleCloseICP}
        whatsappNumber={whatsappNumber}
      />

      {/* 13. Painel Interno CRM Admin com Senha e Sincronização */}
      <AdminCRMModal
        isOpen={crmModalOpen}
        onClose={handleCloseCRM}
      />

    </div>
  );
}
