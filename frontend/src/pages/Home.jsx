import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, Code2, Cpu, Binary, Database, Layout } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';

const ACCENT = '#FF4D00';

const BrutalistBtn = ({ children, to, href, onClick, ghost = false, className = '' }) => {
    const base = `brutalist-btn ${ghost ? 'brutalist-btn-ghost' : ''} ${className}`;
    if (to) return <Link to={to} className={base}>{children}</Link>;
    if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={base}>{children}</a>;
    return <button onClick={onClick} className={base}>{children}</button>;
};

const SectionHeader = ({ title, label }) => (
    <div className="mb-16 border-b-4 border-foreground pb-4">
        <h2 className="brutalist-heading text-5xl sm:text-7xl">
            {title}
        </h2>
        {label && (
            <p className="font-mono text-xs uppercase font-bold mt-2 text-accent">
                {label}
            </p>
        )}
    </div>
);

const Home = () => {
    const { personal, projects, socialLinks } = portfolioData;

    return (
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20">
            {/* ── HERO ─────────────────────────────────────── */}
            <section className="min-h-[80vh] flex flex-col justify-center border-b-8 border-foreground mb-20">
                <motion.p 
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="font-mono text-sm font-bold mb-4"
                >
                    STATUS: ACTIVE // VERSION: 2026.1
                </motion.p>
                
                <motion.h1 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, ease: "circOut" }}
                    className="brutalist-heading text-[12vw] sm:text-[10rem] leading-[0.8] mb-8"
                >
                    PRAJEETH
                </motion.h1>

                <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8 mb-12">
                    <div className="max-w-xl">
                        <p className="font-heading text-2xl sm:text-4xl font-black uppercase mb-4 text-accent">
                            MODELS_THAT_WORKS
                        </p>
                        <p className="font-mono text-sm leading-relaxed opacity-70">
                            {personal.about}
                        </p>
                    </div>
                    
                    <div className="flex flex-wrap gap-4">
                        <BrutalistBtn to="/projects">
                            OPEN_PROJECTS <ArrowRight size={20} />
                        </BrutalistBtn>
                        <BrutalistBtn href={personal.resumeUrl} ghost>
                            GET_RESUME
                        </BrutalistBtn>
                    </div>
                </div>
            </section>

            {/* ── FEATURED WORK ────────────────────────────── */}
            <section className="mb-32">
                <SectionHeader title="SELECTED_WORKS" label="[03_PORTFOLIO]" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {projects.slice(0, 2).map((p, i) => (
                        <div key={p.id} className="brutalist-card p-8 group">
                            <h3 className="brutalist-heading text-3xl mb-4 group-hover:text-accent">
                                {p.title}
                            </h3>
                            <p className="font-mono text-xs opacity-60 mb-8 line-clamp-3">
                                {p.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mb-8">
                                {p.tech.map(t => (
                                    <span key={t} className="px-2 py-1 border border-foreground font-mono text-[10px] font-bold uppercase">
                                        {t}
                                    </span>
                                ))}
                            </div>
                            <Link to="/projects" className="font-mono text-xs font-black uppercase border-b-2 border-accent pb-1">
                                VIEW_DETAILS_
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── EXPERTISE ────────────────────────────────── */}
            <section className="mb-32">
                <SectionHeader title="CORE_EXPERTISE" label="[04_EXPERTISE]" />
                <div className="grid grid-cols-2 sm:grid-cols-4 border-4 border-foreground">
                    {[
                        { label: 'ML_SYSTEMS', icon: Cpu },
                        { label: 'ALGORITHMS', icon: Binary },
                        { label: 'DATA_ARCH', icon: Database },
                        { label: 'INTERFACE', icon: Layout },
                    ].map((s, i) => (
                        <div key={s.label} className="p-8 border-r-4 border-b-4 border-foreground last:border-r-0 flex flex-col items-center justify-center text-center">
                            <s.icon size={32} className="mb-4 text-accent" />
                            <span className="font-heading font-black text-xl uppercase leading-none">{s.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── CONNECT ──────────────────────────────────── */}
            <section className="bg-foreground text-background p-12 sm:p-20 mb-20 text-center">
                <h2 className="brutalist-heading text-4xl sm:text-7xl mb-12">
                    STAY_CONNECTED
                </h2>
                <div className="flex flex-wrap justify-center gap-8">
                    {[
                        { label: 'GITHUB', href: socialLinks.github, Icon: Github },
                        { label: 'LINKEDIN', href: socialLinks.linkedin, Icon: Linkedin },
                        { label: 'EMAIL', href: `mailto:${personal.email}`, Icon: Mail },
                    ].map((s) => (
                        <a 
                            key={s.label} 
                            href={s.href} 
                            className="font-mono text-sm font-black border-b-4 border-accent hover:border-background transition-colors"
                        >
                            {s.label}_
                        </a>
                    ))}
                </div>
            </section>

            <footer className="py-12 border-t-2 border-foreground/10 flex justify-between font-mono text-[10px] font-bold opacity-40">
                <span>© 2026 PRAJEETH_H</span>
                <span>BUILT_FOR_IMPACT</span>
            </footer>
        </div>
    );
};

export default Home;
