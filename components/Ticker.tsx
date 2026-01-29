import React from 'react';

const Ticker: React.FC = () => {
  const text = "• NOME DO PRODUTO • SEU NICHO • RESULTADOS REAIS • MÉTODO COMPROVADO • ALTA PERFORMANCE • ESTRATÉGIA • CRESCIMENTO • SUCESSO • ";
  
  return (
    <div className="w-full bg-[#1e293b] text-white overflow-hidden py-3 border-y border-[#d4af37]/30">
      <div className="relative flex overflow-x-hidden group">
        <div className="animate-scroll whitespace-nowrap flex gap-4">
          <span className="text-xs md:text-sm font-bold tracking-[0.2em] opacity-80">{text}</span>
          <span className="text-xs md:text-sm font-bold tracking-[0.2em] opacity-80">{text}</span>
          <span className="text-xs md:text-sm font-bold tracking-[0.2em] opacity-80">{text}</span>
          <span className="text-xs md:text-sm font-bold tracking-[0.2em] opacity-80">{text}</span>
        </div>
      </div>
    </div>
  );
};

export default Ticker;