import React, { useState } from 'react';
import { PLAN_OPTIONS } from '../data/salesData';
import { PlanOption } from '../types';
import { Check, Flame, ShieldCheck, Sparkles, ArrowRight, Calculator, Gift, Lock, Zap } from 'lucide-react';

interface Props {
  onSelectPlan: (planId: 'curso' | 'mentoria_vip') => void;
}

export const PricingSection: React.FC<Props> = ({ onSelectPlan }) => {
  const [selectedPlanId, setSelectedPlanId] = useState<'curso' | 'mentoria_vip'>('mentoria_vip');
  const [salesTarget, setSalesTarget] = useState<number>(10); // Default 10 sales target per month

  // Projected earnings calculation
  const ticketValue = 197; // average profit per sale
  const projectedRevenue = salesTarget * ticketValue;

  return (
    <section id="precos" className="py-16 sm:py-24 bg-[#0A0A0A] text-white relative border-b-2 border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-zinc-900 border-2 border-[#FACC15] text-[#FACC15] px-4 py-1.5 text-xs font-black uppercase tracking-widest mb-4">
            <Flame className="w-4 h-4 fill-[#FACC15]" />
            <span>05 / PLANOS & MENTORIA EXCLUSIVA</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase italic tracking-tighter text-white mb-4">
            ESCOLHA SEU NÍVEL DE <br />
            <span className="text-[#FACC15] not-italic">ACOMPANHAMENTO</span>
          </h2>

          <p className="text-zinc-400 text-base sm:text-lg font-medium">
            Investimento único com acesso imediato. O valor se paga com suas primeiras vendas.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16 items-stretch">
          
          {PLAN_OPTIONS.map((plan) => {
            const isMentoria = plan.id === 'mentoria_vip';

            return (
              <div
                key={plan.id}
                className={`p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 relative border-2 ${
                  isMentoria
                    ? 'bg-[#FACC15] text-black border-[#FACC15] hover:bg-white'
                    : 'bg-zinc-950 text-white border-white group hover:bg-white hover:text-black'
                }`}
              >
                {/* Badge Tag */}
                {plan.badge && (
                  <div className="bg-black text-white px-3 py-1 text-xs font-black uppercase tracking-widest inline-block self-start mb-4 border border-black">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className={`text-xs font-black uppercase tracking-widest mb-2 ${isMentoria ? 'text-black' : 'text-[#FACC15] group-hover:text-black'}`}>
                    {isMentoria ? '02 / MENTORIA VIP' : '01 / CURSO COMPLETO'}
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter leading-none mb-3">
                    {plan.title}
                  </h3>
                  
                  <p className={`text-xs sm:text-sm font-bold mb-6 ${isMentoria ? 'text-zinc-900' : 'text-zinc-400 group-hover:text-zinc-800'}`}>
                    {plan.description}
                  </p>

                  {/* Price Tag */}
                  <div className={`p-4 border-2 mb-6 ${
                    isMentoria 
                      ? 'bg-black text-white border-black' 
                      : 'bg-zinc-900 border-zinc-800 group-hover:bg-zinc-100 group-hover:border-black group-hover:text-black'
                  }`}>
                    <div className="text-xs font-bold line-through opacity-70 mb-1">
                      De R$ {plan.originalPrice},00 por apenas:
                    </div>

                    <div className="text-3xl sm:text-4xl font-black uppercase italic tracking-tighter">
                      12x R$ {plan.installments.value.toFixed(2).replace('.', ',')}
                    </div>

                    <div className="text-xs font-black uppercase tracking-wider mt-1 opacity-90">
                      OU R$ {plan.currentPrice},00 À VISTA NO PIX
                    </div>
                  </div>

                  {/* Features Checklist */}
                  <ul className="space-y-3 mb-8 text-xs sm:text-sm font-bold">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <div className={`p-0.5 shrink-0 border ${
                          isMentoria 
                            ? 'bg-black text-[#FACC15] border-black' 
                            : 'bg-[#FACC15] text-black border-black group-hover:bg-black group-hover:text-white'
                        }`}>
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        <span className={isMentoria ? 'text-black' : 'text-zinc-200 group-hover:text-black'}>
                          {feat.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action Button */}
                <button
                  id={`select-plan-${plan.id}`}
                  onClick={() => onSelectPlan(plan.id)}
                  className={`w-full py-4 px-6 font-black text-sm uppercase tracking-tighter transition-colors border-2 flex items-center justify-center gap-2 ${
                    isMentoria
                      ? 'bg-black text-white hover:bg-[#FACC15] hover:text-black border-black'
                      : 'bg-[#FACC15] text-black hover:bg-black hover:text-white border-[#FACC15] group-hover:border-black'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-5 h-5 stroke-[3]" />
                </button>

              </div>
            );
          })}

        </div>

        {/* Interactive ROI Calculator Slider */}
        <div className="max-w-3xl mx-auto bg-zinc-950 p-6 sm:p-8 border-2 border-white">
          <div className="flex items-center gap-2 text-[#FACC15] text-xs font-black uppercase tracking-widest mb-3">
            <Calculator className="w-4 h-4 text-[#FACC15]" />
            <span>RETORNO ESTIMADO (ROI)</span>
          </div>

          <h3 className="text-xl sm:text-3xl font-black text-white uppercase tracking-tighter mb-2">
            QUANTO TEMPO LEVA PARA RECUPERAR SEU INVESTIMENTO?
          </h3>
          
          <p className="text-zinc-400 text-xs sm:text-sm font-medium mb-6">
            Simule o número de vendas mensais com o método:
          </p>

          <div className="mb-6">
            <div className="flex justify-between items-center text-xs font-black uppercase tracking-wider text-zinc-300 mb-2">
              <span>METAS DE VENDAS / MÊS:</span>
              <span className="text-[#FACC15] font-mono text-xl">{salesTarget} VENDAS</span>
            </div>
            
            <input 
              type="range" 
              min="1" 
              max="50" 
              value={salesTarget} 
              onChange={(e) => setSalesTarget(parseInt(e.target.value))}
              className="w-full accent-[#FACC15] cursor-pointer h-2 bg-zinc-800"
            />
          </div>

          <div className="bg-zinc-900 p-4 border border-zinc-700 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <div className="text-xs font-black uppercase text-zinc-400">FATURAMENTO MENSAL ESTIMADO:</div>
              <div className="text-2xl sm:text-3xl font-black text-[#FACC15] uppercase italic">
                R$ {projectedRevenue.toLocaleString('pt-BR')},00
              </div>
            </div>

            <div className="bg-black border border-[#FACC15] px-4 py-2.5 text-xs text-[#FACC15] font-black uppercase tracking-wider">
              ⚡ COM APENAS {Math.ceil(497 / ticketValue)} VENDAS NO MÊS VOCÊ RECUPERA SEU INVESTIMENTO!
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
