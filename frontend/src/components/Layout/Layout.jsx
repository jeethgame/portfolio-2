import React, { useState, useEffect } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import ThemeToggle from '../UI/ThemeToggle';
import Grid from '../UI/grid';
import FadingGrid from '../UI/FadingGrid';

const Layout = ({ children }) => {
    const [time, setTime] = useState('');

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
            <div className="absolute inset-0 z-0 pointer-events-none opacity-40 dark:opacity-25">
                <FadingGrid maskOverride="radial-gradient(ellipse 85% 680px at 50% 0%, #000 40%, transparent 100%)" />
            </div>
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
                <ThemeToggle className="pointer-events-auto mt-1" />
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
