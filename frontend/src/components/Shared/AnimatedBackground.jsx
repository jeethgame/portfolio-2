import React from 'react';

/**
 * AnimatedBackground — Paper-HUD dark theme overlays:
 *  • Moving CRT scanline
 *  • Subtle film-grain static
 *  • Technical dot-grid backdrop
 *  • Faint vertical accent lines
 */
const AnimatedBackground = () => {
    return (
        <>
            {/* Moving scanline */}
            <div
                className="fixed top-0 left-0 w-full pointer-events-none z-[90]"
                style={{
                    height: '120px',
                    background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.014), transparent)',
                    animation: 'hudScanline 8s linear infinite',
                }}
            />

            {/* Film-grain static noise */}
            <div
                className="fixed inset-0 pointer-events-none z-[89]"
                style={{
                    opacity: 0.035,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'repeat',
                    backgroundSize: '256px 256px',
                }}
            />

            {/* Technical dot grid */}
            <div
                className="fixed inset-0 pointer-events-none z-0"
                style={{
                    backgroundImage:
                        'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                }}
            />

            {/* Faint vertical guide lines */}
            <div
                className="fixed top-0 bottom-0 pointer-events-none z-0"
                style={{ left: '10%', width: '1px', background: 'rgba(255,255,255,0.02)' }}
            />
            <div
                className="fixed top-0 bottom-0 pointer-events-none z-0"
                style={{ right: '10%', width: '1px', background: 'rgba(255,255,255,0.02)' }}
            />
        </>
    );
};

export default AnimatedBackground;
