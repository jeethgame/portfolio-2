import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
    { path: '/',         label: '/home',     idx: '01' },
    { path: '/about',   label: '/about',    idx: '02' },
    { path: '/projects', label: '/work',    idx: '03' },
    { path: '/skills',  label: '/skills',   idx: '04' },
    { path: '/contact', label: '/connect',  idx: '05' },
];

const Navigation = () => {
    const location = useLocation();
    const [hoveredPath, setHoveredPath] = useState(null);

    return (
        <nav
            className="nav-dock"
            role="navigation"
            aria-label="Main Navigation"
        >
            {/* Status pulse */}
            <div className="flex items-center gap-1.5 px-3 border-r border-ink/20 nav-status-container">
                <span
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ backgroundColor: '#00FF41', animationDuration: '2s' }}
                />
                <span className="font-label text-[9px] uppercase tracking-widest text-ink/50 font-bold nav-status-text">
                    ONLINE
                </span>
            </div>

            {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path;
                const isHovered = hoveredPath === item.path;

                return (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`nav-item ${isActive ? 'active' : ''}`}
                        onMouseEnter={() => setHoveredPath(item.path)}
                        onMouseLeave={() => setHoveredPath(null)}
                        aria-current={isActive ? 'page' : undefined}
                    >
                        <span
                            className="font-label text-[10px] tracking-widest"
                            style={{ color: isActive ? '#00FF41' : 'rgba(17,17,17,0.3)', marginRight: 2 }}
                        >
                            {item.idx}
                        </span>
                        {item.label}
                    </Link>
                );
            })}
        </nav>
    );
};

export default Navigation;
