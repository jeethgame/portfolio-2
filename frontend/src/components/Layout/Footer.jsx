import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Code, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../mock/portfolioData';

const Footer = () => {
    const { personal, socialLinks } = portfolioData;
    const year = new Date().getFullYear();

    const socials = [
        {
            href: socialLinks.github,
            icon: Github,
            label: 'GH',
            id: 'github-link',
            hoverClass: 'hover:border-[#181717] hover:bg-[#181717] hover:text-white',
        },
        {
            href: socialLinks.linkedin,
            icon: Linkedin,
            label: 'LI',
            id: 'linkedin-link',
            hoverClass: 'hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white',
        },
        {
            href: `mailto:${personal.email}`,
            icon: Mail,
            label: 'ML',
            id: 'email-link',
            hoverClass: 'hover:border-[#00FF41] hover:bg-[#00FF41] hover:text-ink',
        },
        {
            href: socialLinks.leetcode,
            icon: Code,
            label: 'LC',
            id: 'leetcode-link',
            hoverClass: 'hover:border-[#FFA116] hover:bg-[#FFA116] hover:text-ink',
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
        <footer className="mt-24 relative z-10" id="site-footer">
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
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
                    {/* Brand */}
                    <div className="md:col-span-5">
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
                        {/* Social row */}
                        <div className="flex items-center gap-3">
                            {socials.map(({ href, icon: Icon, label, id, hoverClass }) => (
                                <a
                                    key={id}
                                    id={id}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className={`w-10 h-10 rounded-md border border-ink/20 bg-transparent text-ink shadow-sm flex items-center justify-center transition-all duration-300 hover:translate-y-1 hover:rounded-full ${hoverClass}`}
                                >
                                    <Icon size={15} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick links */}
                    <div className="md:col-span-3">
                        <p className="font-label text-[10px] uppercase tracking-widest text-ink/40 mb-4 font-bold">Navigation</p>
                        <ul className="space-y-2">
                            {quickLinks.map(link => (
                                <li key={link.href}>
                                    <Link
                                        to={link.href}
                                        className="font-body text-xs text-ink/60 hover:text-ink transition-colors hover:underline underline-offset-4"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Status */}
                    <div className="md:col-span-4">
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
                    </div>
                </div>

                {/* Bottom rule */}
                <div className="max-w-6xl mx-auto mt-12 pt-6 border-t-2 border-ink flex flex-col sm:flex-row justify-between items-center gap-4">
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
