import React from 'react';

const Bio: React.FC = () => {
  return (
    <section className="bg-[#0b1120] pt-20 pb-0 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 pb-20">
          <h3 className="font-serif text-3xl text-white mb-6">
            Eu sou <span className="text-[#d4af37] italic">[Seu Nome]</span>,<br/>
            Especialista em [Sua Área] e criador do [Seu Método]
          </h3>
          <div className="space-y-4 text-slate-400 font-light text-sm leading-relaxed">
            <p>
              Depois de anos de estudo e prática no mercado, descobri que a verdadeira transformação acontece quando focamos nos fundamentos certos e aplicamos estratégias validadas.
            </p>
            <p>
              Hoje, ajudo milhares de pessoas a alcançarem seus objetivos através da minha metodologia, conquistando reconhecimento e liberdade para viverem do que amam.
            </p>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 flex justify-end relative">
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#0b1120] to-transparent z-10"></div>
          <img 
            src="https://picsum.photos/600/800?random=50" 
            alt="Expert Portrait" 
            className="w-full md:w-4/5 rounded-t-full border-t border-r border-l border-slate-800 shadow-2xl relative z-0 mask-image-gradient"
            style={{ maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)' }}
          />
        </div>
      </div>
    </section>
  );
};

export default Bio;