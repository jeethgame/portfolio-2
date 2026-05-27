import React from 'react';

/**
 * AnimatedBackground — Soft Brutalist version:
 *  • Subtle dot pattern
 *  • Faint noise texture
 */
const AnimatedBackground = () => {
    return (
        <div className="fixed inset-0 pointer-events-none z-0">
            {/* Soft Dot Grid */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: 'radial-gradient(var(--foreground) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                    opacity: 0.03
                }}
            />
            
            {/* Texture Noise */}
            <div
                className="absolute inset-0"
                style={{
                    opacity: 0.015,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`
                }}
            />
        </div>
    );
};

export default AnimatedBackground;
