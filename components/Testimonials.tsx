import React from 'react';

const Testimonials: React.FC = () => {
  return (
    <section className="bg-[#0b1120] py-20 border-t border-slate-800">
      <div className="text-center mb-12 px-4">
        <h2 className="font-serif text-3xl md:text-4xl text-white">
          Veja o que nossos alunos estão <span className="text-[#d4af37] italic">conquistando</span><br />
          após aplicar o método
        </h2>
      </div>

      <div className="w-full overflow-hidden relative">
        <div className="flex gap-6 animate-scroll w-max px-4">
           {/* We duplicate the list to make the loop seamless */}
           {[1, 2, 3, 4, 1, 2, 3, 4].map((i, idx) => (
             <div key={idx} className="w-[300px] bg-white rounded-xl p-4 shadow-lg flex-shrink-0 opacity-90 hover:opacity-100 transition-opacity">
               <div className="flex items-center gap-3 mb-3 pb-3 border-b border-gray-100">
                  <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                  <div>
                    <div className="h-3 w-24 bg-slate-200 rounded mb-1"></div>
                    <div className="h-2 w-16 bg-slate-100 rounded"></div>
                  </div>
               </div>
               <div className="space-y-2">
                 <div className="h-3 bg-slate-100 rounded w-full"></div>
                 <div className="h-3 bg-slate-100 rounded w-5/6"></div>
                 <div className="h-3 bg-slate-100 rounded w-4/6"></div>
                 <div className="h-3 bg-slate-100 rounded w-full"></div>
               </div>
               <div className="mt-4 text-[10px] text-gray-400 text-right">Agora mesmo</div>
             </div>
           ))}
        </div>
        
        {/* Gradients to hide edges */}
        <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-[#0b1120] to-transparent z-10"></div>
        <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-[#0b1120] to-transparent z-10"></div>
      </div>
    </section>
  );
};

export default Testimonials;