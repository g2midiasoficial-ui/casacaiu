import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/salesData';
import { Star, Play, Pause, Volume2, CheckCircle2, MessageSquare, Flame, Sparkles } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);

  const filteredTestimonials = selectedCategory === 'todos'
    ? TESTIMONIALS
    : TESTIMONIALS.filter(t => t.category === selectedCategory);

  const toggleAudio = (id: string) => {
    if (playingAudioId === id) {
      setPlayingAudioId(null);
    } else {
      setPlayingAudioId(id);
    }
  };

  return (
    <section id="depoimentos" className="py-16 sm:py-24 bg-[#0A0A0A] text-white relative border-b-2 border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-zinc-900 border-2 border-[#FACC15] text-[#FACC15] px-4 py-1.5 text-xs font-black uppercase tracking-widest mb-4">
            <CheckCircle2 className="w-4 h-4 text-black fill-[#FACC15]" />
            <span>04 / DEPOIMENTOS & RESULTADOS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase italic tracking-tighter text-white mb-4">
            QUEM APLICOU O MÉTODO <br />
            <span className="text-[#FACC15] not-italic">MUDOU SEUS RESULTADOS</span>
          </h2>

          <p className="text-zinc-400 text-base sm:text-lg font-medium">
            Depoimentos reais de alunos que saíram do zero para faturamento recorrente.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'todos', label: 'TODOS OS RESULTADOS' },
            { id: 'infoprodutos', label: 'INFOPRODUTOS' },
            { id: 'servicos', label: 'SERVIÇOS & MENTORIA' },
            { id: 'e-commerce', label: 'E-COMMERCE' },
            { id: 'afiliados', label: 'AFILIADOS' },
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-xs font-black uppercase tracking-widest transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#FACC15] text-black border-2 border-[#FACC15]'
                  : 'bg-zinc-950 text-zinc-300 hover:text-white border-2 border-zinc-800 hover:border-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredTestimonials.map((t) => (
            <div 
              key={t.id}
              className="bg-zinc-950 p-6 sm:p-8 border-2 border-white hover:border-[#FACC15] transition-colors duration-300 relative flex flex-col justify-between"
            >
              <div>
                {/* Result Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="bg-[#FACC15] text-black font-black text-xs uppercase tracking-wider px-3 py-1 border border-black flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 fill-black text-black" />
                    {t.resultText}
                  </span>

                  <span className="text-[11px] font-mono font-bold text-zinc-400 bg-zinc-900 px-2.5 py-1 border border-zinc-700 uppercase">
                    {t.resultBadge}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-zinc-200 text-sm sm:text-base font-medium leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>

                {/* Simulated Audio Message Player */}
                {t.hasAudio && (
                  <div className="mb-6 bg-black p-3.5 border-2 border-[#FACC15] flex items-center justify-between gap-3">
                    <button
                      onClick={() => toggleAudio(t.id)}
                      className="w-10 h-10 bg-[#FACC15] hover:bg-white text-black flex items-center justify-center shrink-0 transition"
                    >
                      {playingAudioId === t.id ? (
                        <Pause className="w-5 h-5 fill-black" />
                      ) : (
                        <Play className="w-5 h-5 fill-black ml-0.5" />
                      )}
                    </button>

                    <div className="flex-1">
                      <div className="flex justify-between text-[11px] text-zinc-400 font-mono font-bold mb-1 uppercase">
                        <span className="flex items-center gap-1 text-[#FACC15]">
                          <Volume2 className="w-3 h-3 text-[#FACC15]" />
                          {playingAudioId === t.id ? '🔊 Áudio Tocando' : 'Áudio do Aluno'}
                        </span>
                        <span>{t.audioDuration}</span>
                      </div>
                      
                      {/* Audio waveform simulation */}
                      <div className="flex items-center gap-1 h-3">
                        {[40, 70, 30, 90, 60, 100, 40, 80, 50, 90, 30, 70, 100, 60, 40, 80, 50].map((height, idx) => (
                          <div 
                            key={idx} 
                            className={`flex-1 transition-all duration-300 ${
                              playingAudioId === t.id && idx <= 10 ? 'bg-[#FACC15] animate-pulse' : 'bg-zinc-700'
                            }`}
                            style={{ height: `${height}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Author Footer */}
              <div className="flex items-center justify-between pt-4 border-t-2 border-zinc-800">
                <div className="flex items-center gap-3">
                  <img 
                    src={t.avatar} 
                    alt={t.name} 
                    className="w-12 h-12 object-cover border-2 border-[#FACC15]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-black text-white text-sm uppercase tracking-tight">{t.name}</h4>
                    <p className="text-xs text-zinc-400 font-bold uppercase">{t.role} • {t.location}</p>
                  </div>
                </div>

                <div className="flex text-[#FACC15]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FACC15] text-[#FACC15]" />
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
