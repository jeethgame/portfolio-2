import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ScrambleText } from '../Shared/ScrambleText';
import StatusBadge from '../Shared/StatusBadge';

const dockItems = [
    { path: '/', label: '01_HOME' },
    { path: '/about', label: '02_ABOUT' },
    { path: '/projects', label: '03_WORK' },
    { path: '/skills', label: '04_SKILLS' },
    { path: '/contact', label: '05_HELLO' },
];

const Navigation = () => {
    const location = useLocation();

    return (
        <nav
            className="fixed z-[1000] flex items-center gap-3 sm:gap-5 soft-card"
            style={{
                bottom: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                padding: '8px 20px',
                whiteSpace: 'nowrap',
                borderRadius: '100px',
                boxShadow: '3px 3px 0px 0px rgba(0,0,0,1)'
            }}
        >
            <StatusBadge latency={24} status="ACTIVE" />

            {dockItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                    <Link
                        key={item.path}
                        to={item.path}
                        className="relative py-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase transition-all duration-200"
                        style={{ 
                            color: isActive ? 'var(--accent)' : 'var(--foreground)',
                        }}
                    >
                        <ScrambleText text={item.label} duration={400} />
                        {isActive && (
                            <div className="absolute -bottom-1 left-0 w-full h-[2px] bg-accent rounded-full" />
                        )}
                    </Link>
                );
            })}
        </nav>
    );
};

export default Navigation;
