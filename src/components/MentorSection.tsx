import React from 'react';
import { Award, CheckCircle2, TrendingUp, Users, DollarSign, ShieldCheck, Sparkles, Star } from 'lucide-react';

export const MentorSection: React.FC = () => {
  return (
    <section id="mentor" className="py-16 sm:py-24 bg-[#0A0A0A] text-white relative border-b-2 border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Mentor Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-zinc-950 p-3 border-2 border-white overflow-hidden">
              <div className="relative aspect-[4/5] overflow-hidden bg-black border border-zinc-800">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80" 
                  alt="Mentor Principal"
                  className="w-full h-full object-cover object-center filter contrast-110"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                {/* Floating Mentor Stats Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-zinc-950 p-4 border-2 border-[#FACC15]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-black text-[#FACC15] uppercase tracking-widest">03 / MENTORIA PRINCIPAL</span>
                    <span className="flex items-center gap-1 text-xs text-white font-black">
                      <Star className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
                      4.97 (1.400+ AVALIAÇÕES)
                    </span>
                  </div>
                  <p className="text-xs text-zinc-300 font-bold uppercase tracking-tight">
                    CRIADORES DO MÉTODO "A CASA CAIU" • +15M FATURADOS
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mentor Bio Content */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 bg-zinc-900 border-2 border-[#FACC15] text-[#FACC15] px-4 py-1.5 text-xs font-black uppercase tracking-widest">
              <Award className="w-4 h-4 fill-[#FACC15] text-black" />
              <span>03 / QUEM VAI TE GUIAR</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black uppercase italic tracking-tighter text-white leading-none">
              MUITO PRAZER, SOMOS OS CRIADORES DO <br />
              <span className="text-[#FACC15] not-italic">"A CASA CAIU"</span>
            </h2>

            <p className="text-zinc-300 text-base sm:text-lg font-medium leading-relaxed">
              Diferente de gurus da internet que vivem de vender teorias antigas, nós estamos diariamente no campo de batalha gerenciando campanhas de tráfego, testando ofertas e faturando alto no digital.
            </p>

            <p className="text-zinc-400 text-sm sm:text-base font-medium leading-relaxed">
              Criamos a Mentoria VIP para resolver de forma definitiva a falta de direcionamento. Aqui você não fica assistindo aulas gravadas de anos atrás — você entra em reuniões diretas de acompanhamento para ajustar seu funil na prática.
            </p>

            {/* Achievement Badges */}
            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              
              <div className="bg-zinc-950 p-5 border-2 border-white group hover:bg-[#FACC15] hover:text-black hover:border-[#FACC15] transition-colors duration-300 cursor-pointer">
                <div className="text-3xl font-black uppercase tracking-tighter text-[#FACC15] group-hover:text-black flex items-center gap-1">
                  <span>+R$ 15M</span>
                </div>
                <div className="text-xs font-black uppercase tracking-widest text-zinc-400 group-hover:text-black mt-1">
                  FATURAMENTO TOTAL
                </div>
              </div>

              <div className="bg-zinc-950 p-5 border-2 border-white group hover:bg-[#FACC15] hover:text-black hover:border-[#FACC15] transition-colors duration-300 cursor-pointer">
                <div className="text-3xl font-black uppercase tracking-tighter text-[#FACC15] group-hover:text-black flex items-center gap-1">
                  <span>+3.200</span>
                </div>
                <div className="text-xs font-black uppercase tracking-widest text-zinc-400 group-hover:text-black mt-1">
                  ALUNOS FORMADOS
                </div>
              </div>

              <div className="bg-zinc-950 p-5 border-2 border-white group hover:bg-[#FACC15] hover:text-black hover:border-[#FACC15] transition-colors duration-300 cursor-pointer">
                <div className="text-3xl font-black uppercase tracking-tighter text-[#FACC15] group-hover:text-black flex items-center gap-1">
                  <span>94.8%</span>
                </div>
                <div className="text-xs font-black uppercase tracking-widest text-zinc-400 group-hover:text-black mt-1">
                  TAXA DE APROVAÇÃO
                </div>
              </div>

            </div>

            {/* Quote Box */}
            <div className="bg-zinc-900 p-5 border-l-4 border-[#FACC15] text-xs sm:text-sm text-zinc-200 font-bold uppercase tracking-wide italic">
              "A nossa missão não é apenas te vender um curso. É te acompanhar até que seus resultados sejam consistentes e recorrentes."
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
