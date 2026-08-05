import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/salesData';
import { ChevronDown, ChevronUp, HelpCircle, Search, MessageCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('1');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = FAQ_ITEMS.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#0A0A0A] text-white relative border-b-2 border-zinc-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-zinc-900 border-2 border-[#FACC15] text-[#FACC15] px-4 py-1.5 text-xs font-black uppercase tracking-widest mb-4">
            <HelpCircle className="w-4 h-4 fill-[#FACC15] text-black" />
            <span>06 / DUVIDAS COMUNS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase italic tracking-tighter text-white mb-4">
            PERGUNTAS <span className="text-[#FACC15] not-italic">FREQUENTES</span>
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base font-medium">
            Tudo o que você precisa saber antes de ingressar no Método A Casa Caiu.
          </p>

          {/* Search Input */}
          <div className="relative mt-6 max-w-md mx-auto">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="BUSCAR DÚVIDA EX: 'PAGAMENTO', 'TEMPO'..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-950 border-2 border-zinc-800 focus:border-[#FACC15] pl-10 pr-4 py-3 text-xs sm:text-sm font-bold uppercase text-white placeholder-zinc-500 outline-none transition"
            />
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div 
                key={faq.id}
                className={`transition border-2 ${
                  isOpen 
                    ? 'bg-zinc-950 border-[#FACC15]' 
                    : 'bg-zinc-950 border-zinc-800 hover:border-white'
                }`}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 select-none cursor-pointer"
                >
                  <span className="font-black uppercase tracking-tight text-sm sm:text-base text-white">
                    {faq.question}
                  </span>
                  <div className="p-1.5 bg-zinc-900 border border-zinc-700 shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4 text-[#FACC15]" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-zinc-300 font-medium leading-relaxed border-t-2 border-zinc-900 pt-3 animate-in fade-in duration-200">
                    {faq.answer}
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
