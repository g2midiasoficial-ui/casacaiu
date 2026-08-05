import React, { useState } from 'react';
import { Flame, ShieldCheck, Lock, Award, Heart, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'termos' | 'privacidade' | null>(null);

  return (
    <footer className="bg-black text-zinc-400 py-12 border-t-2 border-zinc-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b-2 border-zinc-800">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="bg-[#FACC15] p-2 border border-black">
              <Flame className="w-5 h-5 text-black fill-black" />
            </div>
            <div>
              <span className="text-lg font-black text-white uppercase italic tracking-widest">
                A CASA <span className="text-[#FACC15] not-italic">CAIU</span>
              </span>
              <p className="text-[11px] text-zinc-400 font-bold uppercase tracking-wider">MÉTODO & MENTORIA VIP</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-black uppercase tracking-wider">
            <button onClick={() => setActiveModal('termos')} className="hover:text-[#FACC15] transition">
              TERMOS DE USO
            </button>
            <span>•</span>
            <button onClick={() => setActiveModal('privacidade')} className="hover:text-[#FACC15] transition">
              POLÍTICA DE PRIVACIDADE
            </button>
            <span>•</span>
            <span className="text-zinc-500 font-mono">CNPJ: 42.189.504/0001-90</span>
          </div>

          {/* Security Badges */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-zinc-900 px-3 py-1.5 border border-zinc-700 text-[#FACC15] font-black uppercase text-[10px] tracking-wider">
              <Lock className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>SSL 256-BIT SECURE</span>
            </div>
            <div className="flex items-center gap-1.5 bg-zinc-900 px-3 py-1.5 border border-zinc-700 text-[#FACC15] font-black uppercase text-[10px] tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>PLATAFORMA BLINDADA</span>
            </div>
          </div>

        </div>

        {/* Disclaimer Note */}
        <div className="pt-8 text-center max-w-3xl mx-auto space-y-3 text-[11px] text-zinc-500 font-medium leading-relaxed uppercase tracking-wider">
          <p>
            AVISO LEGAL: Os resultados apresentados nesta página dependem do empenho e execução individual de cada aluno. Não prometemos ganhos automáticos sem aplicação contínua. Todos os produtos oferecem garantia incondicional de 7 dias conforme o CDC.
          </p>
          <p className="font-mono">
            © {new Date().getFullYear()} A CASA CAIU TREINAMENTOS LTDA. TODOS OS DIREITOS RESERVADOS.
          </p>
        </div>

      </div>

      {/* Terms / Privacy Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="bg-zinc-950 border-2 border-[#FACC15] p-6 max-w-lg w-full text-zinc-300 space-y-4">
            <h3 className="text-lg font-black text-white uppercase tracking-wider">
              {activeModal === 'termos' ? 'TERMOS DE USO E GARANTIA' : 'POLÍTICA DE PRIVACIDADE'}
            </h3>
            <p className="text-xs font-medium leading-relaxed max-h-60 overflow-y-auto pr-2 uppercase">
              Ao adquirir o treinamento A Casa Caiu, você concorda em utilizar todo o conteúdo estritamente para aprendizado pessoal. O compartilhamento ou comercialização não autorizada de credenciais é proibido.
            </p>
            <button
              onClick={() => setActiveModal(null)}
              className="bg-[#FACC15] text-black font-black uppercase tracking-wider px-4 py-2.5 text-xs w-full border border-black hover:bg-white"
            >
              ENTENDIDO E FECHAR
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
