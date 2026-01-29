import React, { useEffect, useRef } from 'react';
import { PILLARS } from '../constants';
import GoldButton from './GoldButton';

const Pillars: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Remove hidden state classes and add visible state classes
            entry.target.classList.remove('opacity-0', 'translate-y-12');
            entry.target.classList.add('opacity-100', 'translate-y-0');
            // Stop observing once animated
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Offset to trigger slightly before bottom
      }
    );

    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll('.animate-on-scroll');
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#fdfbf6] py-20 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header - Animated */}
        <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-12 transition-all duration-700 ease-out">
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 mb-4">
            Os Pilares do <span className="italic font-bold">Seu Método</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto font-light">
            A estrutura completa que transforma sua carreira ou negócio. Com aulas objetivas e práticas, desenhadas para que você tenha clareza total e consiga aplicar tudo imediatamente!
          </p>
        </div>

        {/* Grid - Cards Animated with Stagger */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {PILLARS.map((pillar, index) => (
            <div 
              key={pillar.id} 
              className="animate-on-scroll opacity-0 translate-y-12 transition-all duration-700 ease-out group bg-[#0f172a] rounded-xl overflow-hidden shadow-xl hover:shadow-2xl hover:border-[#d4af37]/50 border border-slate-800 flex flex-col"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img src={pillar.image} alt={pillar.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0f172a] to-transparent h-20"></div>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-slate-800/90 px-4 py-1 rounded-full border border-slate-600">
                    <span className="text-xs text-white font-medium uppercase tracking-widest">{pillar.subtitle}</span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow items-center text-center">
                <h3 className="font-serif text-xl text-[#d4af37] font-bold mb-3">{pillar.title}</h3>
                <p className="text-slate-300 text-sm font-light leading-relaxed mb-6 flex-grow">{pillar.description}</p>
                
                <div className="flex flex-wrap justify-center gap-2 mt-auto">
                  {pillar.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-wider text-slate-400 border border-slate-700 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mid Section CTA Area - Animated */}
        <div className="animate-on-scroll opacity-0 translate-y-12 transition-all duration-700 ease-out delay-500 bg-[#0f172a] rounded-2xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
           <div className="relative z-10">
              <h3 className="font-serif text-2xl md:text-3xl text-white mb-8">
                Tudo baseado em estratégia validada. O que você aprende aqui, gera resultado amanhã.
              </h3>
              <GoldButton />
           </div>
        </div>
      </div>
    </section>
  );
};

export default Pillars;