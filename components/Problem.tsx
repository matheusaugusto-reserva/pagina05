import React from 'react';
import { X } from 'lucide-react';

const Problem: React.FC = () => {
  return (
    <section className="bg-[#fdfbf6] py-20 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Left Image (Compass) */}
        <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative w-80 h-80 rounded-full bg-[#eaddb6] p-4 shadow-inner flex items-center justify-center">
                 <img 
                    src="https://picsum.photos/400/400?grayscale" 
                    alt="Problem Illustration" 
                    className="w-full h-full object-cover rounded-full mix-blend-multiply opacity-80"
                 />
                 <div className="absolute inset-0 rounded-full border border-[#d4af37] scale-95 opacity-50"></div>
                 <div className="absolute inset-0 rounded-full border border-[#d4af37] scale-90 opacity-30"></div>
            </div>
        </div>

        {/* Right Content */}
        <div className="w-full md:w-1/2 space-y-8">
          <h2 className="font-serif text-3xl md:text-4xl text-slate-900 leading-snug">
            Você se sente estagnado, sem saber qual o próximo passo? Trabalha muito e tem pouco retorno?
          </h2>

          <div className="space-y-4">
            {[
              "Passa horas tentando resolver um problema sem ver evolução real",
              "Sente que falta um passo a passo claro e validado para seguir",
              "Tem insegurança na hora de cobrar pelo seu serviço ou produto"
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="mt-1 min-w-[20px]">
                  <X className="w-5 h-5 text-red-400" strokeWidth={3} />
                </div>
                <p className="text-slate-600 font-light leading-relaxed">{item}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#eaddb6]/30 p-6 rounded-lg border-l-4 border-[#d4af37]">
            <p className="text-slate-800 italic">
              Foi por isso que eu criei o <strong>[Nome do Seu Método]</strong>, uma metodologia que une teoria e prática para te guiar passo a passo até o resultado que você sempre sonhou — com segurança e previsibilidade!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;