import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Eye, ShieldCheck, Flame, Sparkles, CheckCircle2, ArrowRight, Star, Clock, Lock } from 'lucide-react';

interface Props {
  onSelectPlan: (planId: 'curso' | 'mentoria_vip') => void;
}

export const HeroVSL: React.FC<Props> = ({ onSelectPlan }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(15); // Progress percentage
  const [activeChapter, setActiveChapter] = useState('01. A Revelação do Método');
  const [viewersCount, setViewersCount] = useState(1842);
  const [showCTA, setShowCTA] = useState(true); // Default true so users can convert right away if eager
  const videoRef = useRef<HTMLDivElement>(null);

  // Simulated viewer count fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setViewersCount(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Simulated progress timer when video is playing
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          const next = prev + 0.8;
          if (next > 25) setShowCTA(true); // Reveal CTA at key moment
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section id="hero" className="relative bg-[#0A0A0A] text-white pt-8 pb-16 border-b-2 border-zinc-800">
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        
        {/* Urgent Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 bg-zinc-900 border-2 border-[#FACC15] px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-[#FACC15]">
          <Flame className="w-4 h-4 fill-[#FACC15]" />
          <span>00 / REVELAÇÃO EXCLUSIVA — O MÉTODO SECRETO</span>
        </div>

        {/* Main Headline in Bold Typography style */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter italic leading-[0.9] mb-6">
          A CASA <span className="text-[#FACC15]">CAIU.</span><br />
          <span className="text-2xl sm:text-4xl lg:text-5xl font-black not-italic tracking-tighter text-zinc-300">
            PARA OS MÉTODOS ANTIGOS DE VENDAS ONLINE
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-2xl text-zinc-300 max-w-3xl mx-auto font-medium leading-snug mb-8">
          O segredo do ecossistema de <strong className="text-[#FACC15]">Curso + Mentoria VIP</strong> que nos permitiu faturar <span className="text-white font-black underline decoration-[#FACC15] decoration-4">R$ 2.4 Milhões</span> finalmente veio à tona.
        </p>

        {/* VSL Video Player Container */}
        <div id="vsl-player-container" className="relative max-w-4xl mx-auto bg-black border-2 border-white mb-8">
          
          {/* Top Video Status Bar */}
          <div className="bg-zinc-900 px-4 py-2 border-b-2 border-zinc-800 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-300">
            <div className="flex items-center gap-2 font-mono">
              <span className="w-2.5 h-2.5 bg-red-500 animate-ping" />
              <span className="text-red-500 font-black">AO VIVO</span>
              <span className="text-zinc-600">|</span>
              <span className="text-zinc-300 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-[#FACC15]" />
                <strong className="text-white font-black font-mono">{viewersCount.toLocaleString()}</strong> ASSISTINDO
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-zinc-400 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>CAPÍTULO: <strong className="text-[#FACC15]">{activeChapter}</strong></span>
            </div>
          </div>

          {/* Interactive Screen Display */}
          <div 
            ref={videoRef}
            onClick={togglePlay}
            className="relative aspect-video bg-zinc-950 flex flex-col items-center justify-center cursor-pointer group overflow-hidden border-b-2 border-zinc-800"
          >
            {/* Visual Simulated VSL Screen Poster */}
            <div className="absolute inset-0 bg-[#0A0A0A] flex flex-col justify-between p-6 sm:p-10 select-none">
              
              {/* Top Banner on Screen */}
              <div className="flex justify-between items-start">
                <div className="bg-[#FACC15] text-black px-3 py-1 font-black text-xs uppercase tracking-widest flex items-center gap-2">
                  <Flame className="w-4 h-4 fill-black" />
                  <span>AULÃO EXCLUSIVO 2024</span>
                </div>
                <div className="bg-zinc-900 border border-zinc-700 px-2.5 py-1 text-[11px] font-mono font-bold text-zinc-300 uppercase">
                  FULL HD 1080P
                </div>
              </div>

              {/* Center Play Graphic / Overlay */}
              <div className="text-center my-auto">
                {!isPlaying ? (
                  <div className="inline-flex flex-col items-center">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#FACC15] text-black flex items-center justify-center group-hover:bg-white group-hover:scale-105 transition duration-300 border-2 border-black">
                      <Play className="w-10 h-10 sm:w-12 sm:h-12 fill-black ml-1" />
                    </div>
                    <span className="mt-4 bg-zinc-900 border-2 border-[#FACC15] text-[#FACC15] px-5 py-2 font-black text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2">
                      <Volume2 className="w-4 h-4 animate-pulse" />
                      CLIQUE PARA ATIVAR O SOM E ASSISTIR
                    </span>
                  </div>
                ) : (
                  <div className="animate-fade-in text-left bg-zinc-900 p-4 sm:p-6 border-2 border-[#FACC15] max-w-xl mx-auto">
                    <div className="flex items-center gap-2 text-[#FACC15] font-black text-xs uppercase tracking-widest mb-2">
                      <span className="w-2 h-2 bg-[#FACC15] animate-ping" />
                      LEGENDA AO VIVO
                    </div>
                    <p className="text-base sm:text-xl font-bold text-white leading-snug italic">
                      "{progress < 30 
                        ? 'Se você ainda tenta vender no marketing digital usando métodos ultrapassados... A casa caiu!' 
                        : progress < 65 
                        ? 'O segredo da Mentoria VIP é que nós construímos a estrutura COM VOCÊ nas reuniões diretas.' 
                        : 'Aproveite enquanto as poucas vagas de mentoria ainda estão abertas. Clique abaixo!'}"
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Video Info & Progress Bar */}
              <div className="w-full">
                <div className="flex justify-between text-xs text-zinc-400 mb-2 font-mono font-bold uppercase">
                  <span>{isPlaying ? '▶ REPRODUZINDO' : '⏸ PAUSADO'}</span>
                  <span>{Math.floor((progress * 18) / 100)}m {Math.floor(((progress * 18) % 1) * 60)}s / 18m 00s</span>
                </div>
                
                {/* Progress Bar Track */}
                <div className="w-full bg-zinc-900 h-2 border border-zinc-700">
                  <div 
                    className="bg-[#FACC15] h-full transition-all duration-300" 
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* VSL Player Bottom Controls Bar */}
          <div className="bg-zinc-900 px-4 py-3 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <button 
                onClick={togglePlay}
                className="bg-[#FACC15] hover:bg-white text-black px-3.5 py-1.5 font-black text-xs uppercase tracking-tighter transition-colors flex items-center gap-1.5"
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black" />}
                <span>{isPlaying ? 'PAUSAR' : 'ASSISTIR'}</span>
              </button>

              <button 
                onClick={() => setIsMuted(!isMuted)}
                className="bg-black hover:bg-zinc-800 text-white px-3 py-1.5 border border-zinc-700 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4 text-[#FACC15]" />}
                <span className="hidden sm:inline">{isMuted ? 'SEM SOM' : 'SOM ATIVO'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>GARANTIA DE 7 DIAS</span>
            </div>
          </div>
        </div>

        {/* Revealed CTA Section */}
        {showCTA && (
          <div className="bg-zinc-900 p-6 sm:p-10 border-2 border-[#FACC15] max-w-3xl mx-auto text-center">
            
            <div className="inline-block bg-[#FACC15] text-black font-black text-xs uppercase tracking-widest px-4 py-1 mb-4">
              OFERTA ESPECIAL COM MENTORIA
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase italic tracking-tighter mb-3">
              CHEGOU A HORA DE TRANSFORMAR SEUS RESULTADOS.
            </h2>

            <p className="text-zinc-300 text-sm sm:text-base font-medium mb-6">
              Garanta seu acesso ao <strong className="text-[#FACC15]">Método Completo + Acompanhamento VIP</strong> com condição exclusiva.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <button
                id="vsl-cta-mentoria"
                onClick={() => onSelectPlan('mentoria_vip')}
                className="w-full sm:w-auto bg-[#FACC15] text-black font-black text-lg sm:text-xl px-8 py-4 uppercase tracking-tighter hover:bg-white hover:text-black transition-colors duration-200 border-2 border-[#FACC15] hover:border-white flex items-center justify-center gap-3"
              >
                <span>QUERO ACESSO AO MÉTODO + MENTORIA VIP</span>
                <ArrowRight className="w-6 h-6 stroke-[3]" />
              </button>
            </div>

            {/* Micro Guarantees */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-bold uppercase tracking-widest text-zinc-400 border-t border-zinc-800 pt-4">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FACC15]" />
                <span>Acesso Imediato</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FACC15]" />
                <span>7 Dias de Teste</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FACC15]" />
                <span>Checkout 100% Seguro</span>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
