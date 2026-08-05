import React from 'react';
import { XCircle, CheckCircle, Flame, ShieldAlert, Zap, Target, Users, TrendingUp } from 'lucide-react';

export const MethodPillars: React.FC = () => {
  return (
    <section id="metodo" className="py-16 sm:py-24 bg-[#0A0A0A] text-white relative border-b-2 border-zinc-800">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-zinc-900 border-2 border-[#FACC15] text-[#FACC15] px-4 py-1.5 text-xs font-black uppercase tracking-widest mb-4">
            <Flame className="w-4 h-4 fill-[#FACC15]" />
            <span>01 / REVOLUÇÃO DO MERCADO</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-black uppercase italic tracking-tighter text-white mb-4">
            POR QUE O MÉTODO ANTIGO <br />
            <span className="text-[#FACC15] not-italic">RUIU E A CASA CAIU?</span>
          </h2>

          <p className="text-zinc-400 text-base sm:text-lg font-medium">
            Entenda a diferença brutal entre tentar sozinho com fórmulas esgotadas e executar com acompanhamento direto.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          
          {/* Old Method (X) */}
          <div className="bg-zinc-950 p-6 sm:p-8 border-2 border-zinc-800 relative">
            <div className="bg-red-500 text-black px-3 py-1 text-xs font-black uppercase tracking-widest inline-block mb-6">
              01 / O JEITO ANTIGO (ESGOTADO)
            </div>

            <h3 className="text-2xl font-black uppercase tracking-tighter text-red-500 mb-6 flex items-center gap-2">
              <XCircle className="w-6 h-6 text-red-500 shrink-0" />
              <span>COMO 95% DO MERCADO PERDE DINHEIRO:</span>
            </h3>

            <ul className="space-y-4 text-zinc-300 text-sm font-medium">
              <li className="flex items-start gap-3 bg-zinc-900/60 p-3.5 border border-zinc-800">
                <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span><strong className="text-white uppercase font-bold">Cursos Teóricos e Antigos:</strong> Estratégias gravadas que já não funcionam mais no algoritmo atual.</span>
              </li>

              <li className="flex items-start gap-3 bg-zinc-900/60 p-3.5 border border-zinc-800">
                <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span><strong className="text-white uppercase font-bold">Sem Orientação Directa:</strong> Testar anúncios sem saber se a oferta funciona e rasgar dinheiro.</span>
              </li>

              <li className="flex items-start gap-3 bg-zinc-900/60 p-3.5 border border-zinc-800">
                <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span><strong className="text-white uppercase font-bold">Suporte Inexistente:</strong> Dúvidas respondidas semanas depois ou por inteligência artificial genérica.</span>
              </li>

              <li className="flex items-start gap-3 bg-zinc-900/60 p-3.5 border border-zinc-800">
                <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span><strong className="text-white uppercase font-bold">Ferramentas Caras:</strong> Assinaturas obrigatórias antes mesmo de realizar a primeira venda.</span>
              </li>
            </ul>
          </div>

          {/* New Method (A CASA CAIU) */}
          <div className="bg-[#FACC15] text-black p-6 sm:p-8 border-2 border-[#FACC15] relative">
            <div className="bg-black text-white px-3 py-1 text-xs font-black uppercase tracking-widest inline-block mb-6">
              02 / A NOVA ERA (A CASA CAIU)
            </div>

            <h3 className="text-2xl font-black uppercase tracking-tighter text-black mb-6 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-black shrink-0 fill-black" />
              <span>O MÉTODO ELITE DIRETO AO PONTO:</span>
            </h3>

            <ul className="space-y-4 text-zinc-900 text-sm font-bold">
              <li className="flex items-start gap-3 bg-black/10 p-3.5 border border-black/20">
                <CheckCircle className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <span><strong className="uppercase">Mentoria Prática e Acompanhada:</strong> Análise de tela a tela das suas campanhas em reuniões diretas.</span>
              </li>

              <li className="flex items-start gap-3 bg-black/10 p-3.5 border border-black/20">
                <CheckCircle className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <span><strong className="uppercase">Estrutura Pronta de Copia e Cola:</strong> Scripts de alta conversão, templates de anúncios e modelos de páginas.</span>
              </li>

              <li className="flex items-start gap-3 bg-black/10 p-3.5 border border-black/20">
                <CheckCircle className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <span><strong className="uppercase">Acesso Direto aos Mentores:</strong> Grupo VIP no WhatsApp para suporte prioritário imediato.</span>
              </li>

              <li className="flex items-start gap-3 bg-black/10 p-3.5 border border-black/20">
                <CheckCircle className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <span><strong className="uppercase">Foco Total em Lucro Líquido:</strong> Escalar com baixo investimento inicial de forma segura.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* 4 Pillars Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-zinc-950 p-6 border-2 border-white group hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer">
            <div className="text-xs font-black uppercase tracking-widest text-[#FACC15] group-hover:text-black mb-3">
              PILAR 01
            </div>
            <h4 className="text-xl font-black uppercase tracking-tighter mb-2 flex items-center gap-2">
              <Target className="w-5 h-5 text-[#FACC15] group-hover:text-black" />
              OFERTA
            </h4>
            <p className="text-zinc-400 group-hover:text-zinc-800 text-xs sm:text-sm font-medium leading-relaxed">
              Construção de uma oferta irrecusável que faz o cliente comprar de imediato.
            </p>
          </div>

          <div className="bg-zinc-950 p-6 border-2 border-white group hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer">
            <div className="text-xs font-black uppercase tracking-widest text-[#FACC15] group-hover:text-black mb-3">
              PILAR 02
            </div>
            <h4 className="text-xl font-black uppercase tracking-tighter mb-2 flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#FACC15] group-hover:text-black" />
              TRÁFEGO
            </h4>
            <p className="text-zinc-400 group-hover:text-zinc-800 text-xs sm:text-sm font-medium leading-relaxed">
              Anúncios de alto impacto visual que atraem compradores qualificados.
            </p>
          </div>

          <div className="bg-zinc-950 p-6 border-2 border-white group hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer">
            <div className="text-xs font-black uppercase tracking-widest text-[#FACC15] group-hover:text-black mb-3">
              PILAR 03
            </div>
            <h4 className="text-xl font-black uppercase tracking-tighter mb-2 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#FACC15] group-hover:text-black" />
              CONVERSÃO
            </h4>
            <p className="text-zinc-400 group-hover:text-zinc-800 text-xs sm:text-sm font-medium leading-relaxed">
              Scripts de fechamento rápido para conversão de leads no WhatsApp.
            </p>
          </div>

          <div className="bg-zinc-950 p-6 border-2 border-white group hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer">
            <div className="text-xs font-black uppercase tracking-widest text-[#FACC15] group-hover:text-black mb-3">
              PILAR 04
            </div>
            <h4 className="text-xl font-black uppercase tracking-tighter mb-2 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#FACC15] group-hover:text-black" />
              MENTORIA
            </h4>
            <p className="text-zinc-400 group-hover:text-zinc-800 text-xs sm:text-sm font-medium leading-relaxed">
              Encontros com mentores para direcionamento e aceleração de escala.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
