import React from 'react';
import { Github, Linkedin, Mail, Code } from 'lucide-react';
import { portfolioData } from '../../mock/portfolioData';
import { ScrambleText } from '../Shared/ScrambleText';

const Footer = () => {
    const { personal, socialLinks } = portfolioData;

    const socialIcons = [
        { href: socialLinks.github, icon: Github, label: 'GH' },
        { href: socialLinks.linkedin, icon: Linkedin, label: 'LI' },
        { href: `mailto:${personal.email}`, icon: Mail, label: 'ML' },
        { href: socialLinks.leetcode, icon: Code, label: 'LC' },
    ];

    return (
        <footer className="mt-32 pb-40 px-5 sm:px-8">
            <div className="max-w-7xl mx-auto soft-card p-10 sm:p-16 bg-white flex flex-col md:flex-row justify-between items-center gap-10">
                <div className="text-center md:text-left">
                    <h3 className="font-heading font-black text-3xl sm:text-4xl mb-2">
                        <ScrambleText text="PRAJEETH_H" />
                    </h3>
                    <p className="font-mono text-xs font-bold opacity-40 uppercase tracking-widest">
                        AI & ML ENGINEER // BUILT_FOR_IMPACT
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                    {socialIcons.map(({ href, icon: Icon, label }) => (
                        <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-14 h-14 rounded-2xl border-4 border-foreground bg-white flex items-center justify-center hover:bg-accent hover:text-white hover:translate-y-[-4px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
                        >
                            <Icon size={24} />
                        </a>
                    ))}
                </div>

                <div className="text-center md:text-right">
                    <p className="font-mono text-xs font-black uppercase opacity-30 mb-2">
                        © 2026 // ALL_SYSTEMS_OPERATIONAL
                    </p>
                    <div className="flex items-center justify-center md:justify-end gap-2 text-accent font-bold font-mono text-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                        SYNCED_WITH_MAIN_GRID
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;