import React from 'react';
import GoldButton from './GoldButton';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full bg-[#fdfbf6] pt-12 pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center relative z-10">
        
        {/* Logo Area */}
        <div className="mb-8">
           <div className="flex items-center gap-2">
             <div className="text-3xl font-serif italic font-bold text-slate-900">Seu <span className="text-[#d4af37]">Logo</span></div>
             <span className="text-[10px] text-slate-400 tracking-widest uppercase ml-2 border-l pl-2 border-slate-300">Slogan</span>
           </div>
        </div>

        {/* Headline */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-slate-900 leading-tight mb-6">
            A promessa irresistível que vai <span className="italic font-bold">transformar a vida</span> do seu cliente, sem objeções complexas.
          </h1>
          <p className="text-slate-600 text-lg md:text-xl font-light">
            Subtítulo persuasivo explicando o mecanismo único do seu produto e como ele entrega o resultado prometido acima de forma rápida e segura.
          </p>
        </div>

        {/* CTA */}
        <div className="mb-4 relative z-30">
          <GoldButton />
        </div>
      </div>
    </section>
  );
};

export default Hero;