import React from 'react';
import { BONUSES } from '../constants';

const Bonuses: React.FC = () => {
  return (
    <section className="bg-[#0b1120] py-24 px-4 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#d4af37]/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-white">
            Bônus Exclusivos da <span className="text-[#d4af37] italic">Sua Oferta Especial</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BONUSES.map((bonus, idx) => (
            <div key={idx} className="relative group perspective-1000">
              <div className="bg-gradient-to-b from-[#1e293b] to-[#0f172a] rounded-xl overflow-hidden border border-slate-800 hover:border-[#d4af37]/30 transition-all duration-300 h-full flex flex-col">
                <div className="h-64 relative overflow-hidden p-6 flex items-center justify-center bg-[#162032]">
                   {/* Mimic a certificate or document look */}
                   <div className="relative w-full h-full shadow-2xl transform group-hover:scale-105 transition-transform duration-500">
                     <img src={bonus.image} alt={bonus.title} className="w-full h-full object-cover rounded shadow-black/50 shadow-lg opacity-80 group-hover:opacity-100" />
                     <div className="absolute inset-0 bg-gradient-to-t from-[#1e293b] via-transparent to-transparent"></div>
                   </div>
                   <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur px-3 py-1 rounded border border-white/10">
                      <span className="text-[10px] text-[#d4af37] font-bold uppercase tracking-widest">{bonus.subtitle}</span>
                   </div>
                </div>

                <div className="p-8 text-center flex-grow flex flex-col items-center">
                  <h3 className="font-serif text-2xl text-white mb-4 leading-tight">{bonus.title}</h3>
                  <p className="text-slate-400 text-sm font-light leading-relaxed mb-6">{bonus.description}</p>
                  
                  <div className="mt-auto flex flex-wrap justify-center gap-2">
                     {bonus.tags.map((tag, i) => (
                        <span key={i} className="text-[9px] uppercase tracking-widest text-[#d4af37] border border-[#d4af37]/30 px-2 py-1 rounded bg-[#d4af37]/5">
                          {tag}
                        </span>
                     ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bonuses;