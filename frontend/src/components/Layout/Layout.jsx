import React, { useState, useEffect } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import ThemeToggle from '../UI/ThemeToggle';
import Grid from '../UI/grid';
import FadingGrid from '../UI/FadingGrid';

const Layout = ({ children }) => {
    const [time, setTime] = useState('');
    const [gridMode, setGridMode] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('pj_grid_mode') || 'faded';
        }
        return 'faded';
    });

    useEffect(() => {
        localStorage.setItem('pj_grid_mode', gridMode);
    }, [gridMode]);

    const cycleGridMode = () => {
        setGridMode((prev) => {
            if (prev === 'full') return 'faded';
            if (prev === 'faded') return 'off';
            return 'full';
        });
    };

    useEffect(() => {
        const tick = () => {
            const now = new Date();
            setTime(now.toLocaleTimeString('en-IN', {
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
            }));
        };
        tick();
        const id = setInterval(tick, 60000);
        return () => clearInterval(id);
    }, []);

    return (
        <div className="min-h-screen relative overflow-x-hidden bg-paper">
            {/* ── Premium Grid Backdrop ────────────────────── */}
            {gridMode !== 'off' && (
                <div className="absolute inset-0 z-0 pointer-events-none opacity-40 dark:opacity-25">
                    {gridMode === 'full' ? (
                        <Grid />
                    ) : (
                        <FadingGrid maskOverride="radial-gradient(ellipse 85% 680px at 50% 0%, #000 40%, transparent 100%)" />
                    )}
                </div>
            )}
            {/* ── Top-Left Corner metadata ─────────────────── */}
            <div className="fixed top-5 left-5 z-50 pointer-events-none hidden sm:flex flex-col gap-1.5">
                <div className="hud-chip hud-chip-fill">
                    PJ.SYS // LOC: TAMIL_NADU
                </div>
            </div>

            {/* ── Top-Right Corner metadata ────────────────── */}
            <div className="fixed top-5 right-5 z-50 pointer-events-none hidden sm:flex flex-col gap-1.5 items-end">
                <div className="hud-chip hud-chip-fill flex items-center gap-2">
                    <span
                        className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-dot"
                        style={{ backgroundColor: '#00FF41' }}
                    />
                    LIVE_FEED // {time} IST
                </div>
                <div className="flex gap-2 items-center mt-1">
                    <button
                        onClick={cycleGridMode}
                        className="pointer-events-auto px-2.5 py-1 font-label text-[9px] font-black uppercase tracking-widest border-2 border-ink bg-paper text-ink shadow-[2px_2px_0px_0px_var(--ink)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_var(--ink)] transition-all rounded select-none cursor-pointer flex items-center gap-1.5"
                    >
                        <span className="w-1 h-1 rounded-full bg-[#00FF41]" style={{ display: gridMode === 'off' ? 'none' : 'inline-block' }} />
                        GRID: {gridMode}
                    </button>
                    <ThemeToggle className="pointer-events-auto" />
                </div>
            </div>

            {/* ── Navigation (bottom dock) ─────────────────── */}
            <Navigation />

            {/* ── Page content ─────────────────────────────── */}
            <main className="relative z-10 pb-36">
                {children}
            </main>

            <Footer />
        </div>
    );
};

export default Layout;
