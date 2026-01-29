import React from 'react';
import GoldButton from './GoldButton';

const FinalCTA: React.FC = () => {
  return (
    <section className="bg-[#080c17] py-24 px-4 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-[#080c17] to-[#080c17]"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="font-serif text-3xl md:text-5xl text-white mb-6 leading-tight">
          A decisão que você toma hoje pode <span className="text-[#d4af37] italic">mudar toda a sua trajetória</span> profissional.
        </h2>
        <p className="text-slate-400 mb-10 font-light">
          Eu estarei ao seu lado, passo a passo, para te ajudar a construir o resultado que você busca, com mais leveza e previsibilidade.
          <br /><br />
          <strong className="text-white">Seu primeiro passo é agora.</strong>
        </p>
        <GoldButton text="QUERO ME INSCREVER AGORA" />
      </div>
    </section>
  );
};

export default FinalCTA;