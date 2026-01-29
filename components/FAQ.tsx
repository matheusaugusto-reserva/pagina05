import React, { useState } from 'react';
import { FAQS } from '../constants';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#0f172a] py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-serif text-3xl text-white text-center mb-12">Perguntas Frequentes (FAQ)</h2>
        
        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="border-b border-slate-800 pb-4">
              <button 
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between text-left py-2 focus:outline-none group"
              >
                <span className="text-slate-300 font-medium group-hover:text-[#d4af37] transition-colors">
                  {idx > 9 ? `> ${faq.question}` : `> ${faq.question}`}
                </span>
                {openIndex === idx ? (
                  <ChevronUp className="w-5 h-5 text-[#d4af37]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-500 group-hover:text-[#d4af37]" />
                )}
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-slate-500 text-sm font-light leading-relaxed pl-4 border-l border-[#d4af37]/30">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;