import React, { useState, useEffect } from 'react';
import { RECENT_SALES } from '../data/salesData';
import { CheckCircle2, Sparkles, X } from 'lucide-react';

export const SocialProofPopups: React.FC = () => {
  const [currentSale, setCurrentSale] = useState(RECENT_SALES[0]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show first popup after 3 seconds
    const initialTimer = setTimeout(() => {
      setVisible(true);
    }, 3000);

    // Rotate every 12 seconds
    const interval = setInterval(() => {
      setVisible(false);

      setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * RECENT_SALES.length);
        setCurrentSale(RECENT_SALES[randomIndex]);
        setVisible(true);
      }, 1000);

      // Hide after 5 seconds
      setTimeout(() => {
        setVisible(false);
      }, 6000);

    }, 11000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-sm bg-slate-900/95 backdrop-blur-md border border-amber-500/40 p-3.5 rounded-2xl shadow-2xl shadow-amber-500/10 text-white animate-in slide-in-from-bottom-5 duration-300">
      <button 
        onClick={() => setVisible(false)} 
        className="absolute top-2 right-2 text-slate-500 hover:text-slate-300 p-1"
        aria-label="Fechar"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      <div className="flex items-center gap-3">
        <div className="relative">
          <img 
            src={currentSale.avatar} 
            alt={currentSale.name}
            className="w-11 h-11 rounded-full object-cover border-2 border-amber-400/50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-1 -right-1 bg-emerald-500 p-0.5 rounded-full text-slate-950">
            <CheckCircle2 className="w-3.5 h-3.5 text-white" />
          </div>
        </div>

        <div className="text-xs">
          <div className="flex items-center gap-1 font-bold text-amber-300">
            <span>{currentSale.name}</span>
            <span className="text-slate-400 font-normal">de {currentSale.city}/{currentSale.state}</span>
          </div>
          <p className="text-slate-200 font-semibold mt-0.5">
            Adquiriu: <span className="text-white bg-amber-500/20 px-1.5 py-0.5 rounded border border-amber-400/30">{currentSale.planName}</span>
          </p>
          <div className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-yellow-400" />
            <span>Compra realizada {currentSale.timeAgo}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
