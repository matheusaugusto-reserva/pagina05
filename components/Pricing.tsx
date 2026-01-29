import React from 'react';
import { PRICING_TIERS } from '../constants';
import { Check } from 'lucide-react';
import GoldButton from './GoldButton';

const Pricing: React.FC = () => {
  return (
    <section className="bg-[#0b1120] py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
           <h2 className="font-serif text-3xl md:text-5xl text-white mb-4">
             A sua oportunidade de entrar para o
             <br />
             <span className="italic">Nível Seguinte</span> com <span className="text-[#d4af37]">condições exclusivas</span>
           </h2>
           <p className="text-slate-400 text-sm max-w-2xl mx-auto">
             Por tempo limitado, você garante acesso completo a todo o ecossistema do produto + bônus especiais com um desconto que não se repetirá em breve!
           </p>
        </div>

        <div className="flex justify-center w-full">
          {PRICING_TIERS.map((tier, idx) => {
            const isSoldOut = tier.status === 'sold_out';
            const isActive = tier.status === 'active';
            
            return (
              <div 
                key={idx} 
                className={`
                  relative rounded-xl p-8 border flex flex-col w-full max-w-lg
                  ${isActive 
                    ? 'bg-[#1e293b] border-[#d4af37] shadow-[0_0_40px_rgba(212,175,55,0.2)] scale-105 z-10' 
                    : 'bg-[#0f172a] border-slate-800 opacity-70 hover:opacity-100 transition-opacity'
                  }
                `}
              >
                {/* Header */}
                <div className="mb-8 border-b border-slate-700 pb-8 text-center">
                  {tier.status === 'future' ? (
                     <div className="text-xs font-bold text-[#d4af37] mb-2">EM BREVE</div>
                  ) : isActive ? (
                    <div className="inline-block text-xs font-bold text-[#d4af37] mb-4 bg-[#d4af37]/10 px-3 py-1 rounded-full uppercase tracking-wider">Oferta Atual</div>
                  ) : (
                    <div className="text-xs font-bold text-slate-500 mb-2">ENCERRADO</div>
                  )}
                  
                  <h3 className={`font-serif text-4xl mb-4 ${isSoldOut ? 'text-slate-500 line-through decoration-red-500' : 'text-white'}`}>
                    {tier.title}
                  </h3>
                  
                  {isSoldOut && (
                    <span className="text-red-500 font-bold uppercase tracking-widest text-sm block mb-2">Esgotado</span>
                  )}

                  {!isSoldOut && tier.originalPrice && (
                    <p className="text-slate-500 text-sm line-through mb-2">De {tier.originalPrice} por apenas</p>
                  )}
                  
                  <div className="flex items-baseline justify-center gap-1">
                     <span className={`text-5xl font-bold ${isActive ? 'text-[#d4af37]' : 'text-slate-400'}`}>
                       {tier.price}
                     </span>
                     {tier.price && <span className="text-xs text-slate-500 font-medium">/ à vista</span>}
                  </div>
                   {tier.price && <p className="text-slate-400 text-xs mt-2">ou em até 12x no cartão</p>}
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-10 flex-grow px-4">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-sm text-slate-300">
                      <div className={`p-1 rounded-full ${isActive ? 'bg-[#d4af37]/20' : 'bg-slate-700'}`}>
                        <Check className={`w-3 h-3 ${isActive ? 'text-[#d4af37]' : 'text-slate-500'}`} strokeWidth={3} />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Button */}
                {isActive ? (
                  <GoldButton text="GARANTIR MINHA VAGA AGORA" className="w-full py-4 text-sm md:text-base shadow-xl" fullWidth />
                ) : (
                  <button className="w-full py-3 rounded border border-slate-700 text-slate-500 text-xs uppercase cursor-not-allowed" disabled>
                    {isSoldOut ? 'Esgotado' : 'Em breve'}
                  </button>
                )}
                
                {isActive && (
                    <p className="text-[10px] text-center text-slate-500 mt-4 flex items-center justify-center gap-1">
                        🔒 Pagamento 100% seguro
                    </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Pricing;