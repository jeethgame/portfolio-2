import React, { useState, useEffect } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';

/**
 * Layout — wraps every page with:
 *  • Fixed corner HUD metadata (coords, status, version, live clock)
 *  • Bottom-docked Navigation
 *  • Extra bottom padding so content clears the dock
 */
const Layout = ({ children }) => {
    const [time, setTime] = useState('');
    const [dateStr, setDateStr] = useState('');

    useEffect(() => {
        const tick = () => {
            const now = new Date();
            setTime(
                now.toLocaleTimeString('en-IN', {
                    hour12: false,
                    timeZone: 'Asia/Kolkata',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                })
            );
            const d = now.toLocaleDateString('en-GB', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                timeZone: 'Asia/Kolkata',
            });
            setDateStr(d.replace(/\//g, '.'));
        };
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <div className="min-h-screen relative overflow-x-hidden" style={{ background: '#050505' }}>

            {/* ── Corner Metadata: Top-Left ─────────────────── */}
            <div className="fixed top-5 left-5 z-50 pointer-events-none hidden sm:block">
                <p className="font-mono text-[9px] uppercase tracking-widest text-white/35 leading-5">
                    [COORDS] 10.79° N, 78.99° E
                </p>
                <p className="font-mono text-[9px] uppercase tracking-widest text-white/35">
                    [GEO] Tamil Nadu, IND
                </p>
            </div>

            {/* ── Corner Metadata: Top-Right ────────────────── */}
            <div className="fixed top-5 right-5 z-50 pointer-events-none text-right hidden sm:block">
                <div className="flex items-center justify-end gap-2 mb-0.5">
                    <span
                        className="w-1.5 h-1.5 rounded-full animate-pulse"
                        style={{ background: '#00FF94', boxShadow: '0 0 6px #00FF94' }}
                    />
                    <p
                        className="font-mono text-[9px] uppercase tracking-widest font-bold"
                        style={{ color: '#FF4D00' }}
                    >
                        SYSTEM_ONLINE
                    </p>
                </div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-white/35">
                    [LATENCY] 12ms
                </p>
            </div>

            {/* ── Corner Metadata: Bottom-Left ─────────────── */}
            <div className="fixed z-50 pointer-events-none hidden sm:block" style={{ bottom: '88px', left: '20px' }}>
                <p className="font-mono text-[8px] uppercase tracking-widest text-white/25 leading-5">
                    [VERSION] 2.5.0-RC
                </p>
                <p className="font-mono text-[8px] uppercase tracking-widest text-white/15">
                    // INITIALIZING_UI...
                </p>
            </div>

            {/* ── Corner Metadata: Bottom-Right ────────────── */}
            <div className="fixed z-50 pointer-events-none text-right hidden sm:block" style={{ bottom: '88px', right: '20px' }}>
                <p className="font-mono text-[8px] uppercase tracking-widest text-white/25 leading-5">
                    {time} IST
                </p>
                <p className="font-mono text-[8px] uppercase tracking-widest text-white/15">
                    {dateStr}
                </p>
            </div>

            {/* ── Navigation (bottom dock) ──────────────────── */}
            <Navigation />

            {/* ── Page content ─────────────────────────────── */}
            <main className="relative z-10 pb-28">
                {children}
            </main>

            <Footer />
        </div>
    );
};

export default Layout;
