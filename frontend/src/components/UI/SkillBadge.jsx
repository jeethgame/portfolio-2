import React from 'react';

const SkillBadge = ({ icon, name, version, description }) => {
  return (
    <div className="group p-3 flex flex-col hover:scale-105 transition-all cursor-default">
      <div className="flex items-center gap-2 mb-2">
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-current/10 group-hover:bg-current/20 group-hover:shadow-[0_0_12px_currentColor] transition-all text-lg">
          {icon}
        </span>
        <span className="font-heading font-black text-sm uppercase group-hover:translate-x-1 transition-transform">{name}</span>
      </div>
      {version && (
        <div className="text-[9px] font-mono font-bold text-foreground/50 ml-8 group-hover:text-foreground/70 transition-colors">
          v{version}
        </div>
      )}
      {description && (
        <div className="text-[8px] font-mono text-foreground/40 ml-8 group-hover:text-foreground/60 transition-colors mt-0.5">
          {description}
        </div>
      )}
    </div>
  );
};

export default SkillBadge;
