import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { PLAN_OPTIONS } from '../data/salesData';
import { PlanOption } from '../types';
import { X, ShieldCheck, Lock, CreditCard, QrCode, FileText, CheckCircle2, Sparkles, Flame, Copy, ArrowRight, Gift } from 'lucide-react';

interface Props {
  planId: 'curso' | 'mentoria_vip' | null;
  onClose: () => void;
}

export const CheckoutModal: React.FC<Props> = ({ planId, onClose }) => {
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit' | 'boleto'>('pix');
  const [addOrderBump, setAddOrderBump] = useState<boolean>(true); // Order bump checked by default
  const [coupon, setCoupon] = useState<string>('');
  const [couponApplied, setCouponApplied] = useState<boolean>(false);
  const [copiedPix, setCopiedPix] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [installments, setInstallments] = useState('12');

  if (!planId) return null;

  const selectedPlan = PLAN_OPTIONS.find(p => p.id === planId) || PLAN_OPTIONS[1];

  // Pricing calculations
  const orderBumpPrice = addOrderBump ? 29.90 : 0;
  let basePrice = paymentMethod === 'pix' ? selectedPlan.currentPrice : selectedPlan.currentPrice;
  let discount = couponApplied ? 30.00 : 0;
  
  const totalPrice = Math.max(0, basePrice + orderBumpPrice - discount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === 'CASACAIU10' || coupon.trim().toUpperCase() === 'VIP30') {
      setCouponApplied(true);
    } else {
      alert('Cupom inválido! Tente "VIP30" para R$ 30 OFF.');
    }
  };

  const handleCopyPix = () => {
    navigator.clipboard.writeText('00020126580014BR.GOV.BCB.PIX0136casacaiu-mentoria-pix-chave-aleatoria-20265204000053039865405497.005802BR5925A CASA CAIU EDUCACIONAL');
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 3000);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Trigger celebratory confetti burst
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });

    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      
      <div className="bg-zinc-950 border-2 border-white max-w-2xl w-full p-6 sm:p-8 relative text-white my-8">
        
        {/* Close Modal Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white p-2 bg-black border border-zinc-800 transition"
          aria-label="Fechar Checkout"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        {!isSuccess ? (
          <div>
            {/* Header */}
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#FACC15] text-black text-[10px] font-black uppercase tracking-widest px-2.5 py-1 border border-black flex items-center gap-1">
                <Lock className="w-3 h-3 text-black" />
                CHECKOUT 100% SEGURO
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tighter mb-1">
              GARANTIR MINHA VAGA NO <span className="text-[#FACC15] not-italic">{selectedPlan.title}</span>
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium mb-6">
              Preencha seus dados abaixo para receber o acesso imediato.
            </p>

            {/* Payment Method Selector Tabs */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              <button
                type="button"
                onClick={() => setPaymentMethod('pix')}
                className={`py-3 px-2 text-xs sm:text-sm font-black uppercase tracking-wider flex flex-col sm:flex-row items-center justify-center gap-2 border-2 transition ${
                  paymentMethod === 'pix'
                    ? 'bg-[#FACC15] text-black border-[#FACC15]'
                    : 'bg-black text-zinc-400 border-zinc-800 hover:border-white'
                }`}
              >
                <QrCode className="w-4 h-4" />
                <span>PIX (5% OFF)</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('credit')}
                className={`py-3 px-2 text-xs sm:text-sm font-black uppercase tracking-wider flex flex-col sm:flex-row items-center justify-center gap-2 border-2 transition ${
                  paymentMethod === 'credit'
                    ? 'bg-[#FACC15] text-black border-[#FACC15]'
                    : 'bg-black text-zinc-400 border-zinc-800 hover:border-white'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>CARTÃO 12X</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('boleto')}
                className={`py-3 px-2 text-xs sm:text-sm font-black uppercase tracking-wider flex flex-col sm:flex-row items-center justify-center gap-2 border-2 transition ${
                  paymentMethod === 'boleto'
                    ? 'bg-[#FACC15] text-black border-[#FACC15]'
                    : 'bg-black text-zinc-400 border-zinc-800 hover:border-white'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>BOLETO</span>
              </button>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSubmitOrder} className="space-y-4">
              
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-zinc-300 mb-1">NOME COMPLETO</label>
                <input 
                  type="text" 
                  required
                  placeholder="SEU NOME COMPLETO"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black border-2 border-zinc-800 focus:border-[#FACC15] px-4 py-2.5 text-xs font-bold uppercase text-white placeholder-zinc-600 outline-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-zinc-300 mb-1">E-MAIL</label>
                  <input 
                    type="email" 
                    required
                    placeholder="SEUEMAIL@EXEMPLO.COM"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black border-2 border-zinc-800 focus:border-[#FACC15] px-4 py-2.5 text-xs font-bold uppercase text-white placeholder-zinc-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-zinc-300 mb-1">WHATSAPP</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="(11) 99999-9999"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-black border-2 border-zinc-800 focus:border-[#FACC15] px-4 py-2.5 text-xs font-bold uppercase text-white placeholder-zinc-600 outline-none"
                  />
                </div>
              </div>

              {/* Credit Card Specific Fields */}
              {paymentMethod === 'credit' && (
                <div className="p-4 bg-black border-2 border-zinc-800 space-y-3">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-zinc-300 mb-1">NÚMERO DO CARTÃO</label>
                    <input 
                      type="text" 
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-700 focus:border-[#FACC15] px-4 py-2 text-xs font-mono font-bold text-white placeholder-zinc-600 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-zinc-300 mb-1">VALIDADE</label>
                      <input 
                        type="text" 
                        placeholder="MM/AA"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-700 focus:border-[#FACC15] px-3 py-2 text-xs font-mono font-bold text-white placeholder-zinc-600 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-zinc-300 mb-1">CVC</label>
                      <input 
                        type="text" 
                        placeholder="123"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-700 focus:border-[#FACC15] px-3 py-2 text-xs font-mono font-bold text-white placeholder-zinc-600 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-zinc-300 mb-1">PARCELAS</label>
                      <select 
                        value={installments}
                        onChange={(e) => setInstallments(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-700 focus:border-[#FACC15] px-2 py-2 text-xs font-bold uppercase text-white outline-none"
                      >
                        <option value="12">12X R$ {selectedPlan.installments.value.toFixed(2)}</option>
                        <option value="6">6X R$ {(selectedPlan.currentPrice / 6).toFixed(2)}</option>
                        <option value="1">1X R$ {selectedPlan.currentPrice.toFixed(2)} À VISTA</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* PIX Specific Box */}
              {paymentMethod === 'pix' && (
                <div className="p-4 bg-black border-2 border-[#FACC15] text-center space-y-3">
                  <div className="inline-block p-3 bg-white border-2 border-black">
                    <QrCode className="w-28 h-28 text-black" />
                  </div>
                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-[#FACC15] block">QR CODE SIMULADO - APROVAÇÃO INSTANTÂNEA</span>
                    <button
                      type="button"
                      onClick={handleCopyPix}
                      className="mt-2 inline-flex items-center gap-2 bg-[#FACC15] text-black font-black px-4 py-2 text-xs uppercase tracking-wider transition border border-black hover:bg-white"
                    >
                      <Copy className="w-4 h-4" />
                      <span>{copiedPix ? 'CÓDIGO PIX COPIADO!' : 'COPIAR CHAVE PIX COPIA E COLA'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Order Bump Option Box */}
              <div className="p-4 bg-zinc-900 border-2 border-[#FACC15] flex items-start gap-3">
                <input 
                  type="checkbox"
                  id="order-bump"
                  checked={addOrderBump}
                  onChange={(e) => setAddOrderBump(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#FACC15] cursor-pointer"
                />
                <label htmlFor="order-bump" className="text-xs text-zinc-200 cursor-pointer font-bold">
                  <span className="bg-[#FACC15] text-black font-black px-1.5 py-0.5 text-[10px] uppercase tracking-wider mr-1">
                    OFERTA ÚNICA (+ R$ 29,90)
                  </span>
                  PACK ESPECIAL 50 PROMPTS DE IA PARA VENDAS AUTOMÁTICAS.
                </label>
              </div>

              {/* Coupon Code input */}
              <div className="flex gap-2">
                <input 
                  type="text"
                  placeholder="CUPOM DE DESCONTO (TENTE VIP30)"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="flex-1 bg-black border-2 border-zinc-800 px-3 py-2 text-xs font-bold uppercase text-white outline-none focus:border-[#FACC15]"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="bg-zinc-800 hover:bg-zinc-700 text-white font-black uppercase tracking-wider px-4 py-2 text-xs border border-zinc-700"
                >
                  APLICAR
                </button>
              </div>

              {couponApplied && (
                <div className="text-xs font-black uppercase tracking-wider text-[#FACC15] flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 fill-[#FACC15] text-black" /> CUPOM VIP30 APLICADO! R$ 30,00 DE DESCONTO.
                </div>
              )}

              {/* Total Calculation */}
              <div className="bg-black p-4 border-2 border-zinc-800 flex items-center justify-between text-sm">
                <span className="text-zinc-400 font-black uppercase tracking-widest">TOTAL A PAGAR:</span>
                <span className="text-2xl font-black text-[#FACC15] font-mono italic">
                  R$ {totalPrice.toFixed(2).replace('.', ',')}
                </span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full bg-[#FACC15] text-black hover:bg-white font-black text-lg py-4 uppercase tracking-tighter flex items-center justify-center gap-2 transition border-2 border-black"
              >
                <span>FINALIZAR MATRÍCULA AGORA</span>
                <ArrowRight className="w-5 h-5 stroke-[3]" />
              </button>

            </form>
          </div>
        ) : (
          /* SUCCESS STATE VIEW */
          <div className="text-center py-8 space-y-6">
            <div className="w-20 h-20 bg-[#FACC15] text-black flex items-center justify-center mx-auto border-2 border-black animate-bounce">
              <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
            </div>

            <div>
              <span className="bg-[#FACC15] text-black font-black text-xs uppercase tracking-widest px-3 py-1 border border-black">
                🎉 PARABÉNS! SUA VAGA FOI CONFIRMADA
              </span>
              <h3 className="text-3xl font-black text-white mt-3 uppercase italic tracking-tighter">
                SEJA BEM-VINDO AO <span className="text-[#FACC15] not-italic">A CASA CAIU</span>!
              </h3>
              <p className="text-zinc-300 text-sm font-medium max-w-md mx-auto mt-2">
                Enviamos os dados de acesso imediato para o e-mail <strong className="text-white">{email || 'cadastrado'}</strong>.
              </p>
            </div>

            <div className="bg-black p-5 border-2 border-[#FACC15] text-left space-y-3 max-w-md mx-auto text-xs font-bold uppercase">
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-400">PLANO:</span>
                <span className="text-[#FACC15]">{selectedPlan.title}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-400">PEDIDO:</span>
                <span className="font-mono text-white">#ACC-{Math.floor(100000 + Math.random() * 900000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">MENTORIA VIP:</span>
                <span className="text-[#FACC15]">LIBERADA NO PAINEL</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="bg-[#FACC15] hover:bg-white text-black font-black px-8 py-3.5 text-sm uppercase tracking-wider border-2 border-black"
            >
              ACESSAR ÁREA DE MEMBROS AGORA
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
