import React from 'react';

const NumberedLog = ({ prefix, icon: Icon, label, value, colorClass = 'text-clr-blue', cardClass = 'card-blue' }) => {
  return (
    <div className={`soft-card p-6 flex flex-col items-center ${cardClass} group hover:scale-105 transition-all`}>
      <div className="font-mono text-[10px] font-black uppercase text-foreground/40 mb-2">{prefix}</div>
      <div className={`w-10 h-10 rounded-full bg-current bg-opacity-10 border-2 border-current flex items-center justify-center mb-3 group-hover:shadow-[0_0_15px_currentColor] transition-all ${colorClass}`}>
        {Icon ? <Icon size={18} /> : <span>{prefix}</span>}
      </div>
      <div className="font-heading font-black text-3xl mb-1">{value}</div>
      <div className="font-mono text-[9px] font-black uppercase tracking-widest opacity-40">{label}</div>
    </div>
  );
};

export default NumberedLog;
