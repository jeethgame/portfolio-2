import React, { useState, useEffect } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';

/**
 * Layout — Soft Brutalist HUD:
 *  • Bold borders, hard shadows
 *  • Rounded corners (Neubrutalism)
 *  • Floating corner metadata (Cyber elements)
 */
const Layout = ({ children }) => {
    const [time, setTime] = useState('');

    useEffect(() => {
        const tick = () => {
            const now = new Date();
            setTime(now.toLocaleTimeString('en-IN', { hour12: false, hour: '2-digit', minute: '2-digit' }));
        };
        tick();
        const id = setInterval(tick, 60000);
        return () => clearInterval(id);
    }, []);

    return (
        <div className="min-h-screen relative overflow-x-hidden">
            {/* ── Background Pattern ─────────────────────── */}
            <div className="soft-grid-bg" />

            {/* ── Corner Metadata: Top-Left ─────────────────── */}
            <div className="fixed top-6 left-6 z-50 pointer-events-none hidden sm:flex flex-col gap-2">
                <div className="corner-tag border-2 border-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-[11px]">
                    PJ.SYS // LOC: TAMIL_NADU
                </div>
            </div>

            {/* ── Corner Metadata: Top-Right ────────────────── */}
            <div className="fixed top-6 right-6 z-50 pointer-events-none hidden sm:flex flex-col gap-2 items-end">
                <div className="corner-tag border-2 border-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 text-[11px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    LIVE_FEED // {time} IST
                </div>
            </div>

            {/* ── Navigation (bottom dock) ──────────────────── */}
            <Navigation />

            {/* ── Page content ─────────────────────────────── */}
            <main className="relative z-10 pb-32">
                {children}
            </main>

            <Footer />
        </div>
    );
};

export default Layout;
