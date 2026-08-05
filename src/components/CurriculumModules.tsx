import React, { useState } from 'react';
import { COURSE_MODULES } from '../data/salesData';
import { ChevronDown, ChevronUp, PlayCircle, FileText, Video, Sparkles, Clock, BookOpen, CheckCircle, Gift } from 'lucide-react';

export const CurriculumModules: React.FC = () => {
  const [expandedModule, setExpandedModule] = useState<number | null>(1); // Default Module 1 open

  const toggleModule = (id: number) => {
    setExpandedModule(expandedModule === id ? null : id);
  };

  return (
    <section id="modulos" className="py-16 sm:py-24 bg-[#0A0A0A] text-white relative border-b-2 border-zinc-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-zinc-900 border-2 border-[#FACC15] text-[#FACC15] px-4 py-1.5 text-xs font-black uppercase tracking-widest mb-4">
            <BookOpen className="w-4 h-4 fill-[#FACC15] text-black" />
            <span>02 / GRADE CURRICULAR COMPLETA</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase italic tracking-tighter text-white mb-4">
            O QUE VOCÊ VAI APRENDER <br />
            <span className="text-[#FACC15] not-italic">MÓDULO POR MÓDULO</span>
          </h2>

          <p className="text-zinc-400 text-base sm:text-lg font-medium">
            Aulas diretas ao ponto, sem enrolação, com materiais prontos de execução imediata.
          </p>
        </div>

        {/* Modules Accordion List */}
        <div className="space-y-4">
          {COURSE_MODULES.map((module) => {
            const isOpen = expandedModule === module.id;

            return (
              <div 
                key={module.id} 
                className={`transition border-2 ${
                  isOpen 
                    ? 'bg-zinc-950 border-[#FACC15]' 
                    : 'bg-zinc-950 border-zinc-800 hover:border-white'
                }`}
              >
                {/* Module Header Button */}
                <button
                  onClick={() => toggleModule(module.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-start sm:items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-12 h-12 bg-[#FACC15] text-black font-black text-xl flex items-center justify-center shrink-0 border border-black">
                      {module.number}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#FACC15] bg-zinc-900 border border-[#FACC15] px-2 py-0.5">
                          {module.badge || `MÓDULO ${module.number}`}
                        </span>
                        <span className="text-xs text-zinc-400 flex items-center gap-1 font-mono font-bold">
                          <Clock className="w-3.5 h-3.5 text-zinc-500" />
                          {module.duration}
                        </span>
                        <span className="text-xs text-zinc-400 font-mono font-bold">
                          • {module.lessonsCount} AULAS
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-2xl font-black uppercase tracking-tighter text-white">
                        {module.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-1 hidden sm:block font-medium">
                        {module.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="text-zinc-400 hover:text-[#FACC15] p-2 bg-zinc-900 border border-zinc-700 shrink-0">
                    {isOpen ? <ChevronUp className="w-5 h-5 text-[#FACC15]" /> : <ChevronDown className="w-5 h-5 text-zinc-400" />}
                  </div>
                </button>

                {/* Lessons Expanded Content */}
                {isOpen && (
                  <div className="px-5 pb-6 pt-2 border-t-2 border-zinc-800 animate-in fade-in duration-200">
                    <p className="text-xs sm:text-sm text-zinc-200 mb-4 bg-zinc-900 p-3.5 border border-zinc-700 font-medium">
                      <strong className="text-[#FACC15] uppercase font-black">OBJETIVO PRÁTICO:</strong> {module.description}
                    </p>

                    <div className="space-y-2">
                      {module.lessons.map((lesson, idx) => (
                        <div 
                          key={lesson.id} 
                          className="flex items-center justify-between p-3.5 bg-black hover:bg-zinc-900 border border-zinc-800 transition text-xs sm:text-sm"
                        >
                          <div className="flex items-center gap-3">
                            {lesson.type === 'video' && <PlayCircle className="w-4 h-4 text-[#FACC15] shrink-0" />}
                            {lesson.type === 'template' && <FileText className="w-4 h-4 text-emerald-400 shrink-0" />}
                            {lesson.type === 'live' && <Video className="w-4 h-4 text-red-500 shrink-0" />}
                            {lesson.type === 'pdf' && <BookOpen className="w-4 h-4 text-cyan-400 shrink-0" />}

                            <span className="text-zinc-200 font-bold uppercase tracking-tight">
                              <span className="text-zinc-500 font-mono mr-2">{idx + 1}.</span>
                              {lesson.title}
                            </span>

                            {lesson.isBonus && (
                              <span className="bg-[#FACC15] text-black font-black text-[10px] uppercase tracking-widest px-2 py-0.5 border border-black flex items-center gap-1">
                                <Gift className="w-3 h-3 text-black fill-black" />
                                BÔNUS
                              </span>
                            )}
                          </div>

                          <span className="text-xs text-zinc-400 font-mono font-bold shrink-0 ml-2">
                            {lesson.duration}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
