import React from 'react';

const StatusBadge = ({ latency = 24, status = 'ACTIVE' }) => {
  return (
    <div className="flex items-center gap-2 px-3 py-1 border-r-2 border-foreground/20 pr-4">
      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
      <span className="font-mono text-[9px] font-bold uppercase text-foreground/60">{status}</span>
      <span className="font-mono text-[8px] font-bold uppercase text-foreground/40 ml-1">&lt;{latency}ms</span>
    </div>
  );
};

export default StatusBadge;
