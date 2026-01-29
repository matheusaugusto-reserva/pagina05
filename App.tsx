import React from 'react';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Problem from './components/Problem';
import Pillars from './components/Pillars';
import Bonuses from './components/Bonuses';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FinalCTA from './components/FinalCTA';
import Bio from './components/Bio';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#fdfbf6] text-slate-800 overflow-x-hidden font-sans selection:bg-[#d4af37] selection:text-white">
      <Hero />
      <Ticker />
      <Problem />
      <Pillars />
      <Bonuses />
      <Testimonials />
      <Pricing />
      <FinalCTA />
      <Bio />
      <FAQ />
      <Footer />
    </div>
  );
};

export default App;