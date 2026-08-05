import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles, CheckCircle2 } from 'lucide-react';

export const WhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'agent' | 'user'; text: string }>>([
    { sender: 'agent', text: 'Olá! Sou a Camila da equipe de matrículas do A Casa Caiu. Quer ajuda para escolher o melhor plano de mentoria para o seu momento?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInput('');

    // Automated helpful response simulation
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { 
          sender: 'agent', 
          text: 'Ótima pergunta! A Mentoria VIP te dá acesso a encontros quinzenais ao vivo para analisar seus anúncios tela a tela. Garanta sua vaga no botão da página!' 
        }
      ]);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      
      {/* Drawer */}
      {isOpen && (
        <div className="bg-zinc-950 border-2 border-[#25D366] w-80 sm:w-96 shadow-2xl overflow-hidden mb-4 text-white animate-in zoom-in-95 duration-200">
          
          {/* Header */}
          <div className="bg-[#25D366] p-4 flex items-center justify-between text-black border-b-2 border-black">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80"
                  alt="Suporte WhatsApp"
                  className="w-10 h-10 object-cover border-2 border-black"
                  referrerPolicy="no-referrer"
                />
                <span className="w-3 h-3 bg-black border border-[#25D366] absolute bottom-0 right-0 animate-pulse" />
              </div>
              <div>
                <h4 className="font-black text-sm uppercase tracking-tight">SUPORTE VIP WHATSAPP</h4>
                <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-900">
                  ONLINE AGORA • MATRÍCULAS
                </p>
              </div>
            </div>

            <button 
              onClick={() => setIsOpen(false)}
              className="text-black hover:opacity-75 p-1 font-black"
            >
              <X className="w-5 h-5 stroke-[3]" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="p-4 space-y-3 h-64 overflow-y-auto bg-black text-xs font-medium">
            {messages.map((m, idx) => (
              <div 
                key={idx}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`p-3 max-w-[85%] leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#25D366] text-black font-bold border border-black'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-200'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-zinc-950 border-t-2 border-zinc-800 flex gap-2">
            <input 
              type="text"
              placeholder="DIGITE SUA DÚVIDA..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-black border border-zinc-700 px-3 py-2 text-xs font-bold uppercase text-white outline-none focus:border-[#25D366]"
            />
            <button 
              type="submit"
              className="bg-[#25D366] text-black font-black p-2.5 transition border border-black hover:bg-white"
            >
              <Send className="w-4 h-4 stroke-[3]" />
            </button>
          </form>

        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        id="whatsapp-widget-toggle"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#25D366] text-black p-4 border-2 border-black shadow-2xl flex items-center justify-center transition transform hover:scale-105 group cursor-pointer"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-black text-black" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-black text-xs uppercase tracking-wider text-black ml-0 group-hover:ml-2">
          FALAR COM ATENDENTE
        </span>
      </button>

    </div>
  );
};
