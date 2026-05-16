import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, Code2, Cpu, Binary, Database, Layout } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import { ScrambleText } from '../components/Shared/ScrambleText';

const SoftBtn = ({ children, to, href, onClick, ghost = false, className = '' }) => {
    const base = `soft-btn ${ghost ? 'soft-btn-ghost' : ''} ${className}`;
    if (to) return <Link to={to} className={base}>{children}</Link>;
    if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={base}>{children}</a>;
    return <button onClick={onClick} className={base}>{children}</button>;
};

const SectionHeader = ({ title, label }) => (
    <div className="mb-12">
        <h2 className="font-heading font-black text-3xl sm:text-5xl text-foreground">
            <ScrambleText text={title} />
        </h2>
        {label && (
            <p className="font-mono text-xs uppercase font-bold mt-1 text-accent">
                {label}
            </p>
        )}
    </div>
);

const Home = () => {
    const { personal, projects, socialLinks } = portfolioData;

    return (
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16">
            {/* ── HERO ─────────────────────────────────────── */}
            <section className="min-h-[60vh] flex flex-col justify-center mb-16">
                <div className="flex items-center gap-2 mb-4">
                    <div className="corner-tag border-2 border-foreground shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]">
                        ACTIVE
                    </div>
                    <div className="corner-tag bg-accent border-2 border-foreground shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] text-white">
                        V2.6
                    </div>
                </div>
                
                <h1 className="font-heading font-black text-[10vw] sm:text-[6.5rem] leading-[0.85] mb-6 text-foreground">
                    <ScrambleText text="PRAJEETH" duration={1200} />
                </h1>

                <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
                    <div className="max-w-xl">
                        <p className="font-heading text-xl sm:text-2xl font-bold uppercase mb-4 text-accent">
                            BUILDING_INTELLIGENT_SYSTEMS
                        </p>
                        <p className="font-mono text-xs leading-relaxed opacity-70 bg-white/50 p-5 rounded-xl border border-foreground/10">
                            {personal.about}
                        </p>
                    </div>
                    
                    <div className="flex flex-wrap gap-3">
                        <SoftBtn to="/projects">
                            EXPLORE <ArrowRight size={18} />
                        </SoftBtn>
                        <SoftBtn href={personal.resumeUrl} ghost>
                            RESUME
                        </SoftBtn>
                    </div>
                </div>
            </section>

            {/* ── SELECTED WORK ────────────────────────────── */}
            <section className="mb-24">
                <SectionHeader title="SELECTED_WORKS" label="[PROJECTS]" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.slice(0, 2).map((p, i) => (
                        <div key={p.id} className="soft-card p-8 group">
                            <div className="flex justify-between items-start mb-4">
                                <span className="bg-foreground text-white px-2.5 py-0.5 rounded-lg font-mono text-[10px] font-bold">
                                    0{i + 1}
                                </span>
                                <div className="flex gap-2">
                                    {p.tech.slice(0, 2).map(t => (
                                        <span key={t} className="text-[10px] font-mono font-bold text-accent">#{t}</span>
                                    ))}
                                </div>
                            </div>
                            <h3 className="font-heading text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                                {p.title.toUpperCase()}
                            </h3>
                            <p className="font-mono text-[11px] opacity-60 mb-8 leading-relaxed">
                                {p.description}
                            </p>
                            <Link to="/projects" className="soft-btn w-full justify-center py-2 text-xs">
                                DETAILS
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── TECH STACK ───────────────────────────────── */}
            <section className="mb-24">
                <SectionHeader title="TECH_STACK" label="[STACK]" />
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                        { label: 'ML_ENGINEERING', icon: Cpu, color: '#22C55E' },
                        { label: 'CORE_ALGO', icon: Binary, color: '#3B82F6' },
                        { label: 'DATA_SCIENCE', icon: Database, color: '#F59E0B' },
                        { label: 'UI_SYSTEMS', icon: Layout, color: '#EF4444' },
                    ].map((s) => (
                        <div key={s.label} className="soft-card p-6 flex flex-col items-center text-center">
                            <div className="w-12 h-12 rounded-xl border-2 border-foreground flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-white">
                                <s.icon size={24} style={{ color: s.color }} />
                            </div>
                            <span className="font-heading font-bold text-sm leading-none">{s.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── CTA ──────────────────────────────────────── */}
            <section className="soft-card bg-foreground text-background p-10 sm:p-16 mb-20 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-accent opacity-10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <h2 className="font-heading font-black text-3xl sm:text-5xl mb-8 relative z-10">
                    READY_FOR_THE_FUTURE?
                </h2>
                <div className="flex flex-wrap justify-center gap-4 relative z-10">
                    <SoftBtn to="/contact" className="bg-white text-foreground">
                        SAY_HELLO
                    </SoftBtn>
                    <SoftBtn href={socialLinks.linkedin} ghost className="border-white text-white bg-transparent">
                        LINKEDIN
                    </SoftBtn>
                </div>
            </section>

            <footer className="py-8 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] font-bold opacity-30">
                <div className="flex gap-3">
                    <span>© 2026 PRAJEETH_H</span>
                    <span>•</span>
                    <span>ALL_SYSTEMS_NOMINAL</span>
                </div>
                <div className="flex gap-4">
                    {['GH', 'LI', 'LC', 'HR'].map(l => (
                        <span key={l} className="hover:text-accent cursor-pointer">{l}</span>
                    ))}
                </div>
            </footer>
        </div>
    );
};

export default Home;
