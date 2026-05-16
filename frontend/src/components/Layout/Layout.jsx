import React from 'react';
import Navigation from './Navigation';
import Footer from './Footer';

/**
 * Layout — Brutalist Grid version:
 *  • Thick borders, high contrast
 *  • Minimalist bottom dock
 *  • No HUD metadata or scanlines
 */
const Layout = ({ children }) => {
    return (
        <div className="min-h-screen relative overflow-x-hidden">
            {/* ── Brutalist Background ─────────────────────── */}
            <div className="brutalist-grid-bg" />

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
