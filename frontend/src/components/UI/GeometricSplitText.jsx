import React from 'react';
import { cn } from '../../lib/utils';

export const GeometricSplitText = ({ text = "HIRE ME", className, onClick, ...props }) => {
    return (
        <button
            onClick={onClick}
            className={cn(
                "relative overflow-hidden border-2 border-ink bg-paper px-6 py-2.5 font-label text-[10px] font-bold uppercase tracking-[0.2em] transition-all select-none hover:shadow-md active:translate-x-[1px] active:translate-y-[1px] group outline-none",
                className
            )}
            {...props}
        >
            {/* Invisible block ensuring consistent layout boundaries */}
            <span className="opacity-0 block">{text}</span>

            {/* Standard static text layer (fades out on hover) */}
            <span className="absolute inset-0 flex items-center justify-center text-ink group-hover:opacity-0 transition-opacity duration-150">
                {text}
            </span>

            {/* Top Half Segment (slides top-left on hover) */}
            <span 
                className="absolute inset-0 flex items-center justify-center text-ink opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none"
                style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)',
                    transform: 'translate(-5px, -1px)'
                }}
            >
                {text}
            </span>

            {/* Bottom Half Segment (slides bottom-right on hover) */}
            <span 
                className="absolute inset-0 flex items-center justify-center text-ink opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none"
                style={{
                    clipPath: 'polygon(0 50%, 100% 50%, 100% 100%, 0 100%)',
                    transform: 'translate(5px, 1px)'
                }}
            >
                {text}
            </span>

            {/* Glowing neon green slice divider line */}
            <span 
                className="absolute left-0 right-0 top-1/2 h-[1px] bg-accent-green scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-300 pointer-events-none"
                style={{ boxShadow: '0 0 6px rgba(0, 255, 65, 0.8)' }}
            />
        </button>
    );
};

export default GeometricSplitText;
