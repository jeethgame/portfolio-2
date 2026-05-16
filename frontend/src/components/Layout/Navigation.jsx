import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    Home, Briefcase, User, Mail, Menu, X,
    Award, GraduationCap, Building2, FileText, BadgeCheck, MessageSquare,
} from 'lucide-react';

const ACCENT = '#FF4D00';

const dockItems = [
    { path: '/', label: '01 HOME' },
    { path: '/projects', label: '02 WORK' },
    { path: '/skills', label: '03 SKILLS' },
    { path: '/about', label: '04 ABOUT' },
    { path: '/contact', label: '05 CONTACT' },
];

const Navigation = () => {
    const location = useLocation();

    return (
        <>
            {/* ── Bottom Dock ─────────────────────────────── */}
            <nav
                className="fixed z-[1000] flex items-center gap-6 sm:gap-8"
                style={{
                    bottom: '24px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'rgba(8,8,8,0.92)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    padding: '10px 28px',
                    whiteSpace: 'nowrap',
                }}
            >
                {dockItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className="relative py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-all duration-300"
                            style={{ color: isActive ? '#ffffff' : 'rgba(255,255,255,0.38)' }}
                        >
                            {item.label}
                            {isActive && (
                                <span
                                    className="absolute bottom-0 left-0 w-full"
                                    style={{ height: '2px', background: ACCENT }}
                                />
                            )}
                        </Link>
                    );
                })}

                {/* Divider */}
                <span className="w-px h-4 bg-white/10" />

                {/* Status indicator */}
                <div className="flex items-center gap-2">
                    <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: '#00FF94', boxShadow: '0 0 8px #00FF94' }}
                    />
                    <span className="font-mono text-[9px] text-white/35 uppercase hidden sm:inline">
                        SYS.ONLINE
                    </span>
                </div>
            </nav>
        </>
    );
};

export default Navigation;
