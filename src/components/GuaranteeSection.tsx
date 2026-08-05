import React from 'react';
import { ShieldCheck, Lock, RefreshCw, CheckCircle2 } from 'lucide-react';

export const GuaranteeSection: React.FC = () => {
  return (
    <section className="py-16 bg-[#0A0A0A] text-white relative border-b-2 border-zinc-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        <div className="bg-zinc-950 p-6 sm:p-10 border-2 border-white relative overflow-hidden flex flex-col md:flex-row items-center gap-8">
          
          {/* Guarantee Seal Visual Badge */}
          <div className="shrink-0 text-center">
            <div className="w-32 h-32 sm:w-40 sm:h-40 bg-[#FACC15] p-2 border-2 border-black flex items-center justify-center">
              <div className="w-full h-full bg-black flex flex-col items-center justify-center p-2 text-center border-2 border-[#FACC15]">
                <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10 text-[#FACC15] mb-1" />
                <span className="text-2xl sm:text-3xl font-black text-white leading-none">100%</span>
                <span className="text-xs font-black uppercase tracking-widest text-[#FACC15]">GARANTIA</span>
                <span className="text-[10px] text-zinc-400 font-mono font-bold">7 DIAS</span>
              </div>
            </div>
          </div>

          {/* Guarantee Text Content */}
          <div className="space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-zinc-900 border-2 border-[#FACC15] text-[#FACC15] px-4 py-1.5 text-xs font-black uppercase tracking-widest">
              <RefreshCw className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>RISCO ZERO ABSOLUTO</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter italic text-white">
              TESTE POR 7 DIAS COM GARANTIA INCONDICIONAL
            </h2>

            <p className="text-zinc-300 text-sm sm:text-base font-medium leading-relaxed">
              Temos total confiança no método <strong>A Casa Caiu</strong>. Por isso, assumimos todo o risco do seu investimento.
            </p>

            <p className="text-zinc-400 text-xs sm:text-sm font-medium leading-relaxed">
              Assista às aulas, participe das mentorias e acesse todos os materiais. Se decidir que não é para você dentro de 7 dias, solicite 100% do seu dinheiro de volta sem complicação.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs font-black uppercase tracking-wider text-zinc-300 pt-2">
              <span className="flex items-center gap-1.5 text-[#FACC15]">
                <CheckCircle2 className="w-4 h-4 fill-[#FACC15] text-black" /> SEM PERGUNTAS
              </span>
              <span className="flex items-center gap-1.5 text-[#FACC15]">
                <CheckCircle2 className="w-4 h-4 fill-[#FACC15] text-black" /> SEM LETRAS MIÚDAS
              </span>
              <span className="flex items-center gap-1.5 text-[#FACC15]">
                <CheckCircle2 className="w-4 h-4 fill-[#FACC15] text-black" /> REEMBOLSO IMEDIATO
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
