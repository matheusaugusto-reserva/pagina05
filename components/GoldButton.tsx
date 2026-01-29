import React from 'react';

interface GoldButtonProps {
  text?: string;
  className?: string;
  fullWidth?: boolean;
}

const GoldButton: React.FC<GoldButtonProps> = ({ 
  text = "QUERO ESSA OPORTUNIDADE", 
  className = "",
  fullWidth = false
}) => {
  return (
    <button 
      className={`
        uppercase font-bold tracking-wider text-slate-900 
        bg-gradient-to-r from-[#e3c886] via-[#d4af37] to-[#e3c886] 
        hover:bg-gradient-to-l hover:brightness-110 
        transition-all duration-300 py-4 px-8 rounded-lg shadow-lg shadow-amber-500/20
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {text}
    </button>
  );
};

export default GoldButton;