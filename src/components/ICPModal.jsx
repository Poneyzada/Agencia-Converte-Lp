import React, { useState, useEffect } from 'react';
import { X, ArrowRight, CheckCircle2, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { siteConfig } from '../config/siteConfig';

export default function ICPModal({ isOpen, onClose, whatsappNumber }) {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    siteInstagram: '',
    segmento: 'Moda e varejo · loja física',
    momento: 'Já vendo, mas sem previsibilidade',
    estrutura: 'Tenho gestor de tráfego ou agência',
    desafios: '',
    objetivos: '',
    investimento: 'R$ 2.500 a R$ 5.000 / mês'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [utms, setUtms] = useState({});

  useEffect(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      setUtms({
        utm_source: urlParams.get('utm_source') || 'direto',
        utm_medium: urlParams.get('utm_medium') || '',
        utm_campaign: urlParams.get('utm_campaign') || ''
      });
    } catch (e) {
      console.error(e);
    }
  }, []);

  if (!isOpen) return null;

  const cleanPhone = (num) => num ? num.replace(/\D/g, '') : siteConfig.whatsappNumber;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const generateWhatsAppMessage = () => {
    const text = `*Olá! Gostaria de agendar meu Diagnóstico Avance+!*

*Informações do meu negócio:*
• *Nome:* ${formData.nome}
• *WhatsApp:* ${formData.telefone}
• *@ da Marca ou Site:* ${formData.siteInstagram || 'Não informado'}
• *Segmento:* ${formData.segmento}
• *Momento Atual:* ${formData.momento}
• *Estrutura Atual:* ${formData.estrutura}
• *Desafios:* ${formData.desafios || 'Apresentar na reunião'}
• *Objetivos:* ${formData.objetivos || 'Crescimento com previsibilidade'}
• *Disponibilidade de Investimento:* ${formData.investimento}`;

    return encodeURIComponent(text);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.nome.trim()) newErrors.nome = 'Digite seu nome completo.';
    if (formData.telefone.replace(/\D/g, '').length < 10) newErrors.telefone = 'Digite seu WhatsApp com DDD.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    const leadId = 'DIAG-' + Date.now().toString().slice(-6);
    const dateFormatted = new Date().toLocaleString('pt-BR');

    try {
      const existing = JSON.parse(localStorage.getItem('converte_leads_db') || '[]');
      const newLead = {
        id: leadId,
        date: dateFormatted,
        status: 'Novo Lead',
        nome: formData.nome,
        telefone: formData.telefone,
        email: '-',
        segment: formData.segmento,
        revenue: formData.momento,
        budget: formData.investimento,
        source: formData.siteInstagram || 'Não informado',
        serviceGoal: formData.objetivos || 'Diagnóstico via Pop-up WhatsApp',
        note: `Desafios: ${formData.desafios} | Estrutura: ${formData.estrutura}`,
        utms
      };
      localStorage.setItem('converte_leads_db', JSON.stringify([newLead, ...existing]));
    } catch (err) {
      console.error('Error saving local lead:', err);
    }

    const webhookUrl = siteConfig.googleSheetWebhookUrl || localStorage.getItem('converte_google_webhook_url');
    if (webhookUrl && webhookUrl.startsWith('http')) {
      fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data_hora: dateFormatted,
          id: leadId,
          origem_tag: 'popup_whatsapp_g4',
          nome: formData.nome,
          telefone: formData.telefone,
          email: '-',
          momento: formData.momento,
          segmento: formData.segmento,
          verba_anuncios: formData.investimento,
          site_instagram: formData.siteInstagram || 'Não informado',
          utm_source: utms.utm_source || 'site_lp',
          utm_medium: utms.utm_medium || 'popup_whatsapp',
          utm_campaign: utms.utm_campaign || 'autoridade_antes_do_trafego'
        })
      }).catch(err => console.warn('Google Sheets Webhook notice:', err));
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.5 } });

      const targetPhone = cleanPhone(whatsappNumber || siteConfig.whatsappNumber);
      const waUrl = `https://wa.me/${targetPhone}?text=${generateWhatsAppMessage()}`;
      window.open(waUrl, '_blank');
    }, 400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white text-[#0B1426] rounded-[22px] p-5 sm:p-8 shadow-2xl overflow-y-auto max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-gray-200">
          <div>
            <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#FF5823] block mb-1">
              Diagnóstico Avance+
            </span>
            <h3 className="font-bold text-lg sm:text-2xl text-[#0B1426] leading-tight">
              Responda rápido antes de ir para o WhatsApp
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Assim nossos fundadores já recebem seu contexto e agilizam o atendimento.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900 transition-colors cursor-pointer shrink-0"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            
            {/* Row 1: Nome & WhatsApp */}
            <div className="flex flex-wrap gap-3">
              <label className="flex-1 min-w-[200px] flex flex-col gap-1.5 text-xs sm:text-sm font-semibold">
                Seu nome *
                <input
                  type="text"
                  name="nome"
                  required
                  value={formData.nome}
                  onChange={handleChange}
                  placeholder="Como podemos te chamar"
                  className="min-h-[44px] px-3.5 border border-[#D9D9D4] rounded-xl text-sm bg-[#FAFAF8] text-[#0B1426] focus:outline-none focus:border-[#FF5823]"
                />
                {errors.nome && <span className="text-xs text-red-600 font-normal">{errors.nome}</span>}
              </label>

              <label className="flex-1 min-w-[200px] flex flex-col gap-1.5 text-xs sm:text-sm font-semibold">
                WhatsApp com DDD *
                <input
                  type="tel"
                  name="telefone"
                  required
                  value={formData.telefone}
                  onChange={handleChange}
                  placeholder="(00) 00000-0000"
                  className="min-h-[44px] px-3.5 border border-[#D9D9D4] rounded-xl text-sm bg-[#FAFAF8] text-[#0B1426] focus:outline-none focus:border-[#FF5823]"
                />
                {errors.telefone && <span className="text-xs text-red-600 font-normal">{errors.telefone}</span>}
              </label>
            </div>

            {/* Row 2: @ da marca & Segmento */}
            <div className="flex flex-wrap gap-3">
              <label className="flex-1 min-w-[200px] flex flex-col gap-1.5 text-xs sm:text-sm font-semibold">
                @ da marca ou site
                <input
                  type="text"
                  name="siteInstagram"
                  value={formData.siteInstagram}
                  onChange={handleChange}
                  placeholder="@suamarca ou www..."
                  className="min-h-[44px] px-3.5 border border-[#D9D9D4] rounded-xl text-sm bg-[#FAFAF8] text-[#0B1426] focus:outline-none focus:border-[#FF5823]"
                />
              </label>

              <label className="flex-1 min-w-[200px] flex flex-col gap-1.5 text-xs sm:text-sm font-semibold">
                Segmento e modelo de negócio
                <select
                  name="segmento"
                  value={formData.segmento}
                  onChange={handleChange}
                  className="min-h-[44px] px-3 border border-[#D9D9D4] rounded-xl text-sm bg-[#FAFAF8] text-[#0B1426] focus:outline-none focus:border-[#FF5823]"
                >
                  <option>Moda e varejo · loja física</option>
                  <option>Moda e varejo · e-commerce</option>
                  <option>Saúde e estética</option>
                  <option>Serviços</option>
                  <option>Negócio local</option>
                  <option>Outro</option>
                </select>
              </label>
            </div>

            {/* Row 3: Momento & Estrutura */}
            <div className="flex flex-wrap gap-3">
              <label className="flex-1 min-w-[200px] flex flex-col gap-1.5 text-xs sm:text-sm font-semibold">
                Momento atual da empresa
                <select
                  name="momento"
                  value={formData.momento}
                  onChange={handleChange}
                  className="min-h-[44px] px-3 border border-[#D9D9D4] rounded-xl text-sm bg-[#FAFAF8] text-[#0B1426] focus:outline-none focus:border-[#FF5823]"
                >
                  <option>Começando a vender</option>
                  <option>Já vendo, mas sem previsibilidade</option>
                  <option>Vendo bem e quero escalar</option>
                </select>
              </label>

              <label className="flex-1 min-w-[200px] flex flex-col gap-1.5 text-xs sm:text-sm font-semibold">
                Estrutura atual de marketing
                <select
                  name="estrutura"
                  value={formData.estrutura}
                  onChange={handleChange}
                  className="min-h-[44px] px-3 border border-[#D9D9D4] rounded-xl text-sm bg-[#FAFAF8] text-[#0B1426] focus:outline-none focus:border-[#FF5823]"
                >
                  <option>Faço tudo sozinho(a)</option>
                  <option>Tenho social media</option>
                  <option>Tenho gestor de tráfego ou agência</option>
                  <option>Ainda não tenho nada estruturado</option>
                </select>
              </label>
            </div>

            {/* Row 4: Desafios */}
            <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold">
              Principais desafios de marketing e vendas
              <textarea
                name="desafios"
                rows={2}
                value={formData.desafios}
                onChange={handleChange}
                placeholder="O que mais trava as suas vendas hoje?"
                className="p-3 border border-[#D9D9D4] rounded-xl text-sm bg-[#FAFAF8] text-[#0B1426] focus:outline-none focus:border-[#FF5823] resize-y"
              />
            </label>

            {/* Row 5: Objetivos */}
            <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold">
              Objetivos de crescimento
              <textarea
                name="objetivos"
                rows={2}
                value={formData.objetivos}
                onChange={handleChange}
                placeholder="Onde você quer chegar nos próximos meses?"
                className="p-3 border border-[#D9D9D4] rounded-xl text-sm bg-[#FAFAF8] text-[#0B1426] focus:outline-none focus:border-[#FF5823] resize-y"
              />
            </label>

            {/* Row 6: Investimento */}
            <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold">
              Disponibilidade para investir por mês (serviço e anúncios)
              <select
                name="investimento"
                value={formData.investimento}
                onChange={handleChange}
                className="min-h-[44px] px-3 border border-[#D9D9D4] rounded-xl text-sm bg-[#FAFAF8] text-[#0B1426] focus:outline-none focus:border-[#FF5823]"
              >
                <option>Até R$ 2.500 / mês</option>
                <option>R$ 2.500 a R$ 5.000 / mês</option>
                <option>R$ 5.000 a R$ 10.000 / mês</option>
                <option>Acima de R$ 10.000 / mês</option>
              </select>
            </label>

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 min-h-[52px] rounded-xl btn-cta text-[#0B1426] font-bold text-sm sm:text-base uppercase tracking-wide flex items-center justify-center gap-2 cursor-pointer shadow-xl disabled:opacity-60"
            >
              <span>{isSubmitting ? 'Enviando...' : 'Ir para o WhatsApp com minhas respostas'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        ) : (
          <div className="py-6 text-center space-y-5 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-[#0B1426]">
                Tudo pronto!
              </h3>
              <p className="text-sm text-gray-600 max-w-md mx-auto">
                Seus dados já foram registrados com sucesso. Caso o WhatsApp não tenha aberto automaticamente, clique no botão abaixo.
              </p>
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/${cleanPhone(whatsappNumber || siteConfig.whatsappNumber)}?text=${generateWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl font-bold text-sm sm:text-base shadow-xl"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Abrir Conversa no WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
