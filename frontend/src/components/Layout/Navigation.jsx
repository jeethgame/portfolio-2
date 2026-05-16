import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const ACCENT = '#FF4D00';

const dockItems = [
    { path: '/', label: '01_PRAJEETH' },
    { path: '/about', label: '02_BACKGROUND' },
    { path: '/projects', label: '03_PORTFOLIO' },
    { path: '/skills', label: '04_EXPERTISE' },
    { path: '/contact', label: '05_CONNECT' },
];

const Navigation = () => {
    const location = useLocation();

    return (
        <>
            {/* ── Brutalist Bottom Dock ─────────────────────── */}
            <nav
                className="fixed z-[1000] flex items-center gap-4 sm:gap-6 brutalist-card"
                style={{
                    bottom: '24px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'var(--background)',
                    padding: '8px 24px',
                    whiteSpace: 'nowrap',
                }}
            >
                {dockItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className="relative py-2 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-tighter transition-all duration-100"
                            style={{ 
                                color: isActive ? ACCENT : 'var(--foreground)',
                                textDecoration: isActive ? 'underline' : 'none',
                                textDecorationThickness: '2px',
                                textUnderlineOffset: '4px'
                            }}
                        >
                            {item.label}
                        </Link>
                    );
                })}
            </nav>
        </>
    );
};

export default Navigation;
