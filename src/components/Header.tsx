import React, { useState } from 'react';
import { Flame, ShieldCheck, Award, MessageCircle, Menu, X, ArrowRight } from 'lucide-react';

interface Props {
  onSelectPlan: (planId: 'curso' | 'mentoria_vip') => void;
}

export const Header: React.FC<Props> = ({ onSelectPlan }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header id="main-header" className="bg-[#0A0A0A]/95 backdrop-blur-md border-b-2 border-zinc-800 sticky top-[41px] z-40 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => scrollToSection('hero')}>
          <div className="bg-[#FACC15] p-2 border border-[#FACC15] text-black group-hover:bg-white transition-colors">
            <Flame className="w-5 h-5 fill-black" />
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-black tracking-tighter text-[#FACC15] uppercase italic">
              A CASA <span className="text-white">CAIU</span>
            </span>
            <div className="text-[10px] uppercase font-black text-zinc-400 tracking-widest -mt-1 flex items-center gap-1.5">
              <span>2024 / EDICÃO ELITE</span>
              <span className="w-1.5 h-1.5 bg-[#FACC15] animate-ping" />
            </div>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-zinc-300">
          <button onClick={() => scrollToSection('metodo')} className="hover:text-[#FACC15] transition-colors">
            Método
          </button>
          <button onClick={() => scrollToSection('modulos')} className="hover:text-[#FACC15] transition-colors">
            Módulos
          </button>
          <button onClick={() => scrollToSection('mentor')} className="hover:text-[#FACC15] transition-colors">
            Mentoria
          </button>
          <button onClick={() => scrollToSection('depoimentos')} className="hover:text-[#FACC15] transition-colors">
            Depoimentos
          </button>
          <button onClick={() => scrollToSection('precos')} className="hover:text-[#FACC15] transition-colors">
            Planos
          </button>
          <button onClick={() => scrollToSection('faq')} className="hover:text-[#FACC15] transition-colors">
            FAQ
          </button>
        </nav>

        {/* Header Action CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            id="header-cta-mentoria"
            onClick={() => onSelectPlan('mentoria_vip')}
            className="bg-[#FACC15] text-black font-black px-5 py-2.5 uppercase tracking-tighter text-xs hover:bg-white transition-colors border-2 border-[#FACC15] hover:border-white flex items-center gap-2"
          >
            <span>QUERO A MENTORIA VIP</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Hamburger Menu */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-white hover:text-[#FACC15] bg-zinc-900 border border-zinc-700"
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-[#FACC15]" /> : <Menu className="w-6 h-6 text-[#FACC15]" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0A0A] border-b-2 border-zinc-800 px-4 py-6 space-y-3 animate-in slide-in-from-top duration-200">
          <button
            onClick={() => scrollToSection('metodo')}
            className="block w-full text-left py-2.5 text-xs font-bold uppercase tracking-widest text-zinc-200 hover:text-[#FACC15] border-b border-zinc-800"
          >
            01 / O Método
          </button>
          <button
            onClick={() => scrollToSection('modulos')}
            className="block w-full text-left py-2.5 text-xs font-bold uppercase tracking-widest text-zinc-200 hover:text-[#FACC15] border-b border-zinc-800"
          >
            02 / Módulos
          </button>
          <button
            onClick={() => scrollToSection('mentor')}
            className="block w-full text-left py-2.5 text-xs font-bold uppercase tracking-widest text-zinc-200 hover:text-[#FACC15] border-b border-zinc-800"
          >
            03 / Mentoria
          </button>
          <button
            onClick={() => scrollToSection('depoimentos')}
            className="block w-full text-left py-2.5 text-xs font-bold uppercase tracking-widest text-zinc-200 hover:text-[#FACC15] border-b border-zinc-800"
          >
            04 / Depoimentos
          </button>
          <button
            onClick={() => scrollToSection('precos')}
            className="block w-full text-left py-2.5 text-xs font-bold uppercase tracking-widest text-zinc-200 hover:text-[#FACC15] border-b border-zinc-800"
          >
            05 / Planos
          </button>
          <button
            onClick={() => scrollToSection('faq')}
            className="block w-full text-left py-2.5 text-xs font-bold uppercase tracking-widest text-zinc-200 hover:text-[#FACC15] border-b border-zinc-800"
          >
            06 / Dúvidas
          </button>

          <div className="pt-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onSelectPlan('mentoria_vip');
              }}
              className="w-full bg-[#FACC15] text-black font-black py-3.5 flex items-center justify-center gap-2 text-xs uppercase tracking-tighter hover:bg-white transition-colors border-2 border-[#FACC15]"
            >
              <span>GARANTIR MENTORIA VIP</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
