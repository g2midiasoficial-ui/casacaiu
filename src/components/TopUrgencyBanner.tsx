import React, { useState, useEffect } from 'react';
import { Flame, Clock, Users, Sparkles } from 'lucide-react';

interface Props {
  onSelectPlan: (planId: 'curso' | 'mentoria_vip') => void;
}

export const TopUrgencyBanner: React.FC<Props> = ({ onSelectPlan }) => {
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 52 });
  const [spotsLeft] = useState(7);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        } else {
          return { minutes: 15, seconds: 0 }; // Loop for urgency
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div id="top-urgency-banner" className="bg-[#0A0A0A] border-b-2 border-[#FACC15] text-white py-2.5 px-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs font-bold uppercase tracking-wider gap-2 sm:gap-4 text-center sm:text-left">
        <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
          <span className="bg-[#FACC15] text-black px-2.5 py-1 font-black uppercase tracking-widest flex items-center gap-1.5 text-[11px]">
            <Flame className="w-3.5 h-3.5 fill-black" />
            00 / OFERTA LIMITADA
          </span>
          <span className="font-bold text-zinc-300">
            MENTORIA VIP: <span className="bg-zinc-900 text-[#FACC15] px-2 py-0.5 border border-[#FACC15] font-black">{spotsLeft} VAGAS RESTANTES</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 font-mono text-[#FACC15] bg-zinc-900 px-3 py-1 border border-zinc-800 text-xs">
            <Clock className="w-3.5 h-3.5 text-[#FACC15]" />
            <span className="text-zinc-400 uppercase font-sans font-bold">EXPIRA EM:</span>
            <span className="font-black text-white text-sm tracking-wider">
              {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </div>

          <button
            id="banner-cta-button"
            onClick={() => onSelectPlan('mentoria_vip')}
            className="hidden md:flex items-center gap-1.5 bg-[#FACC15] hover:bg-white text-black font-black px-3.5 py-1.5 uppercase tracking-tighter text-xs transition-colors duration-200"
          >
            <Sparkles className="w-3.5 h-3.5" />
            GARANTIR VAGA VIP
          </button>
        </div>
      </div>
    </div>
  );
};
