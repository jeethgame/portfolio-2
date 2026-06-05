import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../../mock/portfolioData';

const Footer = () => {
    const { personal, socialLinks } = portfolioData;
    const year = new Date().getFullYear();

    const socials = [
        {
            href: socialLinks.github,
            label: 'GH',
            id: 'github-link',
            path: 'M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z',
        },
        {
            href: socialLinks.linkedin,
            label: 'LI',
            id: 'linkedin-link',
            path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
        },
        {
            href: `mailto:${personal.email}`,
            label: 'ML',
            id: 'email-link',
            path: 'M2 4h20c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H2c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm10 9L2 6v12h20V6l-10 7zm0-2 8.7-5H3.3L12 11z',
        },
        {
            href: socialLinks.leetcode,
            label: 'LC',
            id: 'leetcode-link',
            path: 'M8.7 17.3 3.4 12l5.3-5.3 1.4 1.4L6.2 12l3.9 3.9-1.4 1.4zm6.6 0-1.4-1.4 3.9-3.9-3.9-3.9 1.4-1.4 5.3 5.3-5.3 5.3z',
        },
    ];

    const quickLinks = [
        { name: '/home',     href: '/' },
        { name: '/about',    href: '/about' },
        { name: '/work',     href: '/projects' },
        { name: '/skills',   href: '/skills' },
        { name: '/connect',  href: '/contact' },
    ];

    return (
        <footer className="mt-24 pb-24 relative z-10" id="site-footer">
            {/* Ticker / Live Log */}
            <div className="overflow-hidden border-t-2 border-b border-ink bg-ink">
                <div className="ticker-track py-2">
                    {Array(4).fill(0).map((_, i) => (
                        <span key={i} className="font-label text-[10px] text-paper/70 uppercase tracking-widest mr-8 shrink-0">
                            <span className="text-green-400 mr-2" style={{ color: '#00FF41' }}>[INFO]</span>
                            sys.status: NOMINAL
                            <span className="mx-6 opacity-30">//</span>
                            <span className="text-green-400 mr-2" style={{ color: '#00FF41' }}>[ACTIVE]</span>
                            available_for_opportunities: TRUE
                            <span className="mx-6 opacity-30">//</span>
                            <span className="text-green-400 mr-2" style={{ color: '#00FF41' }}>[INFO]</span>
                            location: Tamil_Nadu, India
                            <span className="mx-6 opacity-30">//</span>
                            <span className="text-green-400 mr-2" style={{ color: '#00FF41' }}>[TRACE]</span>
                            stack: AI · ML · Full-Stack · Python
                            <span className="mx-6 opacity-30">│</span>
                        </span>
                    ))}
                </div>
            </div>

            {/* Main footer body */}
            <div className="bg-paper border-t-2 border-ink px-6 sm:px-12 py-14">
                <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 gap-12 md:grid-cols-12">
                    {/* Brand */}
                    <div className="md:col-span-5 footer-brand-col">
                        <div className="module-header mb-4 inline-flex">
                            <span>PRAJEETH_H.SYS</span>
                            <span className="ml-4 opacity-40">v2.6.0</span>
                        </div>
                        <p className="font-label text-[10px] uppercase tracking-widest text-ink/50 mb-6">
                            AI &amp; ML Engineer · Full-Stack Developer
                        </p>
                        <p className="font-body text-xs text-ink/60 leading-relaxed max-w-xs mb-8">
                            Passionate about building intelligent systems at the intersection of AI, data, and software engineering.
                        </p>
                        {/* Social links */}
                        <div className="footer-brutalist-links">
                            <div className="footer-slab-bg footer-slab-1" />
                            <div className="footer-slab-bg footer-slab-2" />

                            <div className="footer-concrete-block">
                                <div className="footer-concrete-texture" />
                                <div className="footer-paper-texture" />

                                <div className="footer-main-content">
                                    <div className="footer-title-text">LINKS</div>

                                    <div className="footer-social-grid">
                                        {socials.map(({ href, label, id, path }) => (
                                            <a
                                                key={id}
                                                id={id}
                                                href={href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={label}
                                                className="footer-social-cell"
                                            >
                                                <svg viewBox="0 0 24 24" className="footer-social-icon" aria-hidden="true">
                                                    <path d={path} />
                                                </svg>
                                            </a>
                                        ))}
                                    </div>
                                </div>

                                <div className="footer-scan-effect" />
                                <div className="footer-rivet footer-rivet-1" />
                                <div className="footer-rivet footer-rivet-2" />
                                <div className="footer-rivet footer-rivet-3" />
                                <div className="footer-rivet footer-rivet-4" />
                            </div>

                            <div className="footer-type-accent">SYS//SOCIAL_LINKS</div>
                            <div className="footer-corner-bracket footer-bracket-tl" />
                            <div className="footer-corner-bracket footer-bracket-tr" />
                            <div className="footer-corner-bracket footer-bracket-bl" />
                            <div className="footer-corner-bracket footer-bracket-br" />
                        </div>
                    </div>

                    {/* Quick links */}
                    <div className="md:col-span-3 footer-nav-col">
                        <p className="font-label text-[10px] uppercase tracking-widest text-ink/40 mb-4 font-bold">Navigation</p>
                        <ul className="space-y-2">
                            {quickLinks.map(link => (
                                <li key={link.href}>
                                    <Link
                                        to={link.href}
                                        className="font-body text-sm text-ink/60 hover:text-ink transition-colors hover:underline underline-offset-4"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Status */}
                    <div className="md:col-span-4 footer-status-col">
                        <p className="font-label text-[10px] uppercase tracking-widest text-ink/40 mb-4 font-bold">System Status</p>
                        <div className="space-y-3">
                            {[
                                { label: 'Availability',  value: 'OPEN', green: true },
                                { label: 'Response Time', value: '< 24h' },
                                { label: 'Stack',         value: 'AI · ML · Web' },
                                { label: 'Base',          value: 'Tamil Nadu, IN' },
                            ].map(item => (
                                <div key={item.label} className="flex justify-between items-center border-b border-ink/10 pb-2">
                                    <span className="font-label text-[10px] uppercase tracking-wider text-ink/40">{item.label}</span>
                                    <span
                                        className="font-label text-[10px] uppercase tracking-wider font-bold"
                                        style={{ color: item.green ? '#00FF41' : 'var(--ink)' }}
                                    >
                                        {item.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 flex justify-center sm:justify-end">
                            <div className="footer-ghost footer-glitch-target" aria-hidden="true">
                                <div className="footer-ghost-red">
                                    <div className="footer-ghost-pupil" />
                                    <div className="footer-ghost-pupil1" />
                                    <div className="footer-ghost-eye" />
                                    <div className="footer-ghost-eye1" />
                                    <div className="footer-ghost-top0" />
                                    <div className="footer-ghost-top1" />
                                    <div className="footer-ghost-top2" />
                                    <div className="footer-ghost-top3" />
                                    <div className="footer-ghost-top4" />
                                    <div className="footer-ghost-st0" />
                                    <div className="footer-ghost-st1" />
                                    <div className="footer-ghost-st2" />
                                    <div className="footer-ghost-st3" />
                                    <div className="footer-ghost-st4" />
                                    <div className="footer-ghost-st5" />
                                    {Array.from({ length: 18 }, (_, i) => (
                                        <div key={`ghost-an-${i + 1}`} className={`footer-ghost-an footer-ghost-an${i + 1}`} />
                                    ))}
                                </div>
                                <div className="footer-ghost-shadow" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom rule */}
                <div className="mx-auto mt-12 flex w-full max-w-[1500px] flex-col items-center justify-between gap-4 border-t-2 border-ink pt-6 sm:flex-row">
                    <span className="font-label text-[9px] uppercase tracking-widest text-ink/40">
                        © {year} // PRAJEETH_H — ALL_RIGHTS_RESERVED
                    </span>
                    <span className="font-label text-[9px] uppercase tracking-widest text-ink/40 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#00FF41' }} />
                        ALL_SYSTEMS_NOMINAL
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
