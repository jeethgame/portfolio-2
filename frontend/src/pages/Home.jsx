import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, Code2, Cpu, Binary, Database, Layout } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';

const ACCENT = '#FF4D00';

/* ── Reusable HUD Button ─────────────────────────────────────────── */
const HudBtn = ({ children, to, href, onClick, ghost = false, className = '' }) => {
    const base = [
        'relative inline-flex items-center gap-2.5 px-7 py-3',
        'font-mono text-[11px] uppercase tracking-[0.15em] font-semibold',
        'transition-all duration-200 cursor-pointer select-none border-2',
        ghost
            ? 'border-white/20 text-white/50 hover:border-white/60 hover:text-white'
            : 'border-white text-white hover:bg-white hover:text-black',
        className,
    ].join(' ');

    const corner = (
        <span
            className="absolute pointer-events-none"
            style={{
                top: '-3px', left: '-3px', width: '10px', height: '10px',
                borderTop: `2px solid ${ACCENT}`, borderLeft: `2px solid ${ACCENT}`,
            }}
        />
    );

    if (to) return <Link to={to} className={base}>{corner}{children}</Link>;
    if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={base}>{corner}{children}</a>;
    return <button onClick={onClick} className={base}>{corner}{children}</button>;
};

/* ── Section header with orange bullet ──────────────────────────── */
const SectionHeader = ({ title, label, counter }) => (
    <div className="mb-14">
        <div className="flex items-baseline gap-4 flex-wrap">
            <span className="font-mono text-xl font-bold" style={{ color: ACCENT }}>● {'>'}</span>
            <h2 className="font-heading font-black text-4xl sm:text-5xl uppercase tracking-tight text-white">
                {title}
            </h2>
            {counter && (
                <span className="font-mono text-[10px] text-white/20 ml-auto hidden sm:block">{counter}</span>
            )}
        </div>
        {label && (
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 mt-1 ml-9">
                {label}
            </p>
        )}
    </div>
);

/* ── Project module card ─────────────────────────────────────────── */
const ModuleCard = ({ id, lang, name, desc, metric, value, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="relative p-8 border border-white/10 bg-[#080808]/60 hover:border-white/25 transition-all duration-400 group flex flex-col"
        style={{ minHeight: '280px' }}
    >
        {/* Orange bracket TL */}
        <span
            className="absolute pointer-events-none"
            style={{
                top: '-1px', left: '-1px', width: '16px', height: '16px',
                borderTop: `2px solid ${ACCENT}`, borderLeft: `2px solid ${ACCENT}`,
            }}
        />

        <div className="flex justify-between items-start mb-6">
            <span className="font-mono text-[9px] bg-white text-black px-2 py-0.5 font-bold">{id}</span>
            <span className="font-mono text-[9px] text-white/30">{lang}</span>
        </div>

        <h3 className="font-heading text-2xl font-bold text-white mb-4 leading-tight group-hover:text-[#FF4D00] transition-colors duration-300">
            {name}
        </h3>

        <p className="font-mono text-xs text-white/40 leading-relaxed mb-auto pb-8">{desc}</p>

        <div>
            <div className="flex justify-between font-mono text-[9px] text-white/30 mb-2">
                <span>{metric}</span>
                <span>{value}%</span>
            </div>
            <div className="h-[2px] w-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <motion.div
                    className="h-full"
                    style={{ background: ACCENT, boxShadow: `0 0 8px rgba(255,77,0,0.5)` }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: delay + 0.4, ease: 'easeOut' }}
                />
            </div>
        </div>
    </motion.div>
);

/* ── Main Home component ─────────────────────────────────────────── */
const Home = () => {
    const { personal, projects, socialLinks } = portfolioData;

    const modules = projects.slice(0, 3).map((p, i) => ({
        id: `SYS_0${i + 1}`,
        lang: p.tech.slice(0, 2).join(' / ').toUpperCase(),
        name: p.title.replace(/\s+/g, '_').toUpperCase(),
        desc: p.description,
        metric: ['COMPLETION', 'STABILITY', 'EFFICIENCY'][i],
        value: [72, 55, 68][i],
    }));

    const socials = [
        { label: 'GITHUB', val: '@Prajeeth-12', href: socialLinks.github, Icon: Github },
        { label: 'LINKEDIN', val: '/in/prajeeth-h', href: socialLinks.linkedin, Icon: Linkedin },
        { label: 'LEETCODE', val: '/Prajeeth-12', href: socialLinks.leetcode, Icon: Code2 },
        { label: 'EMAIL', val: personal.email, href: `mailto:${personal.email}`, Icon: Mail },
    ];

    return (
        <div className="text-white">

            {/* ════════════════════════════════════════════════
                HERO
            ════════════════════════════════════════════════ */}
            <section className="min-h-[92vh] max-w-7xl mx-auto px-5 sm:px-8 flex items-center pt-16">
                <div className="grid grid-cols-12 gap-8 w-full items-center">

                    {/* Left: Dot-matrix title */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="col-span-12 lg:col-span-7 space-y-8"
                    >
                        <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-white/25">
                            {'[ SESSION_INIT_' + new Date().getFullYear() + '.' + String(new Date().getMonth() + 1).padStart(2, '0') + '.' + String(new Date().getDate()).padStart(2, '0') + ' ]'}
                        </p>

                        <div>
                            <h1
                                className="font-heading font-bold uppercase tracking-tight leading-[0.82]"
                                style={{
                                    fontSize: 'clamp(4.5rem, 12vw, 8.5rem)',
                                    background: 'radial-gradient(circle, #ffffff 35%, transparent 40%)',
                                    backgroundSize: '8px 8px',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                    filter: 'drop-shadow(0 0 48px rgba(255,255,255,0.08))',
                                }}
                            >
                                PRAJEETH
                            </h1>

                            <p
                                className="font-heading text-lg sm:text-2xl font-bold tracking-[0.35em] mt-3 uppercase"
                                style={{ color: ACCENT }}
                            >
                                AI &amp; ML ENGINEER
                            </p>
                        </div>

                        <p className="font-mono text-sm text-white/38 max-w-md leading-relaxed tracking-wider">
                            BUILDING INTELLIGENT SYSTEMS THAT DEFY GRAVITY.
                            <br />
                            <span className="text-white/18 mt-3 block">. . .</span>
                        </p>

                        <div className="flex flex-wrap gap-4 pt-1">
                            <HudBtn to="/projects">
                                ENTER_SYSTEM <ArrowRight size={14} />
                            </HudBtn>
                            <HudBtn href={personal.resumeUrl} ghost>
                                <Download size={13} /> DOWNLOAD_RESUME
                            </HudBtn>
                        </div>
                    </motion.div>

                    {/* Right: Profile card */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.18 }}
                        className="col-span-12 lg:col-span-5 flex justify-center lg:justify-end"
                    >
                        <div
                            className="relative w-full max-w-[360px] p-3 group"
                            style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)' }}
                        >
                            {/* HUD corner brackets */}
                            <span className="absolute -top-px -left-px w-6 h-6" style={{ borderTop: '2px solid white', borderLeft: '2px solid white' }} />
                            <span className="absolute -bottom-px -right-px w-6 h-6" style={{ borderBottom: '2px solid white', borderRight: '2px solid white' }} />

                            {/* Header bar */}
                            <div className="flex justify-between items-center mb-3 px-2">
                                <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest">
                                    [ENTITY_PROFILE]
                                </span>
                                <div className="flex items-center gap-1.5">
                                    <span
                                        className="w-1.5 h-1.5 rounded-full animate-pulse"
                                        style={{ background: '#00FF94' }}
                                    />
                                    <span className="font-mono text-[9px] font-bold text-[#00FF94]">LIVE_FEED</span>
                                </div>
                            </div>

                            {/* Image */}
                            <div
                                className="aspect-[4/5] overflow-hidden relative group-hover:brightness-100 transition-all duration-500"
                                style={{ filter: 'grayscale(1) contrast(1.1)', border: '1px solid rgba(255,255,255,0.06)' }}
                            >
                                <img
                                    src="https://i.pravatar.cc/480?u=prajeeth_h_2026"
                                    alt={personal.name}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                                <div
                                    className="absolute inset-0 pointer-events-none"
                                    style={{
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)',
                                    }}
                                />
                                {/* Halftone dot overlay */}
                                <div
                                    className="absolute inset-0 pointer-events-none opacity-[0.14]"
                                    style={{
                                        backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
                                        backgroundSize: '4px 4px',
                                    }}
                                />
                                <div className="absolute top-3 left-3 font-mono text-[8px] bg-black text-white px-2 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                    REC_ID: PJ2026
                                </div>
                            </div>

                            {/* Info footer */}
                            <div className="px-2 pt-4 pb-2">
                                <h3 className="font-heading text-xl font-bold text-white">{personal.name}</h3>
                                <p
                                    className="font-mono text-[10px] font-bold uppercase tracking-widest mt-0.5"
                                    style={{ color: ACCENT }}
                                >
                                    {personal.title.split('|')[0].trim()}
                                </p>
                                <div
                                    className="grid grid-cols-2 gap-3 mt-4 pt-4"
                                    style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
                                >
                                    <div>
                                        <p className="font-mono text-[8px] text-white/28 uppercase mb-1">DESIGNATION</p>
                                        <p className="font-mono text-[10px] text-white font-bold uppercase">ML_ENGINEER</p>
                                    </div>
                                    <div>
                                        <p className="font-mono text-[8px] text-white/28 uppercase mb-1">STATUS</p>
                                        <div className="flex items-center gap-1.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#00FF94] animate-pulse" />
                                            <p className="font-mono text-[10px] text-[#00FF94] font-bold">AVAILABLE</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ════════════════════════════════════════════════
                ROOT_ACCESS — About manifesto
            ════════════════════════════════════════════════ */}
            <section
                className="max-w-7xl mx-auto px-5 sm:px-8 py-24"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
            >
                <SectionHeader title="ROOT_ACCESS" label="// IDENTITY_MANIFEST" />

                <div className="grid grid-cols-12 gap-10 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="col-span-12 lg:col-span-5"
                    >
                        <h3 className="font-heading text-3xl sm:text-4xl font-black text-white leading-tight">
                            BUILDING INTELLIGENT<br />SYSTEMS THAT{' '}
                            <em className="not-italic" style={{ color: ACCENT }}>DEFY LIMITS.</em>
                        </h3>
                        <p className="font-mono text-[10px] text-white/20 mt-10">// ENGINEERING THE FUTURE WITH AI</p>
                    </motion.div>

                    <div className="col-span-12 lg:col-span-7 space-y-12">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {[
                                {
                                    num: '01', slug: 'PHILOSOPHY', title: 'PRECISION_FIRST',
                                    body: 'Every model, every system, every line of code is built with precision. I believe in clean architecture that prioritizes performance, scalability, and user sovereignty.',
                                },
                                {
                                    num: '02', slug: 'EXECUTION', title: 'ML_DRIVEN',
                                    body: 'AI and machine learning are not buzzwords — they are tools. I engineer them into practical applications that solve real, measurable business problems.',
                                },
                            ].map((card, i) => (
                                <motion.div
                                    key={card.num}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                >
                                    <p className="font-mono text-[9px] tracking-widest mb-3" style={{ color: ACCENT }}>
                                        {card.num} // {card.slug}
                                    </p>
                                    <h4
                                        className="font-heading font-bold text-lg text-white mb-3"
                                        style={{
                                            background: 'radial-gradient(circle, #ffffff 40%, transparent 45%)',
                                            backgroundSize: '4px 4px',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text',
                                        }}
                                    >
                                        {card.title}
                                    </h4>
                                    <p className="font-mono text-xs text-white/40 leading-relaxed">{card.body}</p>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-4 pt-2">
                            <HudBtn to="/about">
                                [ ACCESS_FULL_PROFILE ] <ArrowRight size={12} />
                            </HudBtn>
                            <HudBtn href={personal.resumeUrl} ghost>
                                [ DOWNLOAD_ASSET_LOG ]
                            </HudBtn>
                        </div>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════════
                DEPLOYED_MODULES — Projects preview
            ════════════════════════════════════════════════ */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-24">
                <SectionHeader
                    title="DEPLOYED_MODULES"
                    label="// ACTIVE_PROJECTS"
                    counter={`TOTAL_NODES: 0${modules.length} // LAST_SYNC: LIVE`}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {modules.map((mod, i) => (
                        <ModuleCard key={mod.id} {...mod} delay={i * 0.1} />
                    ))}
                </div>

                <div className="mt-12 flex justify-end">
                    <HudBtn to="/projects">
                        INITIALIZE_WORK_MODULE <ArrowRight size={14} />
                    </HudBtn>
                </div>
            </section>

            {/* ════════════════════════════════════════════════
                CAPABILITY_MATRIX — Skills preview
            ════════════════════════════════════════════════ */}
            <section
                className="max-w-7xl mx-auto px-5 sm:px-8 py-24"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
            >
                <SectionHeader title="CAPABILITY_MATRIX" label="// TECHNICAL_EXPERTISE" />
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { label: 'NEURAL_NETS', val: 'ML/DL', icon: Cpu, color: '#00FFFF' },
                        { label: 'SCRIPTING', val: 'PYTHON', icon: Binary, color: '#FF4D00' },
                        { label: 'ARCH_DEV', val: 'FULLSTACK', icon: Layout, color: '#00FF94' },
                        { label: 'DATABASES', val: 'SQL/NOSQL', icon: Database, color: '#FFFF00' },
                    ].map((s, i) => (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-6 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group text-center"
                        >
                            <s.icon size={20} style={{ color: s.color }} className="mx-auto mb-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                            <div className="font-heading font-black text-lg mb-1">{s.val}</div>
                            <div className="font-mono text-[8px] text-white/20 uppercase tracking-widest">{s.label}</div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12">
                    <HudBtn to="/skills" ghost>
                        [ VIEW_FULL_STACK_LOGS ]
                    </HudBtn>
                </div>
            </section>

            {/* ════════════════════════════════════════════════
                CONNECTION_TERMINAL — CTA
            ════════════════════════════════════════════════ */}
            <section
                className="max-w-7xl mx-auto px-5 sm:px-8 py-24"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
            >
                <div className="grid grid-cols-12 gap-10">
                    <motion.div
                        className="col-span-12 lg:col-span-8"
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest mb-6">
                            [CONNECTION_TERMINAL]
                        </p>
                        <h2
                            className="font-heading font-black text-white uppercase leading-none tracking-tight mb-12"
                            style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)' }}
                        >
                            READY_FOR<br />TRANSMISSION?
                        </h2>
                        <div className="flex flex-wrap gap-4">
                            <HudBtn to="/contact">SEND_MESSAGE</HudBtn>
                            <HudBtn href={personal.resumeUrl}>
                                <Download size={14} /> DOWNLOAD_RESUME_V2
                            </HudBtn>
                        </div>
                    </motion.div>

                    <motion.div
                        className="col-span-12 lg:col-span-4 flex flex-col justify-end space-y-3"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        {socials.map((s) => (
                            <a
                                key={s.label}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex justify-between items-center pb-3 group transition-all duration-200"
                                style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
                            >
                                <span className="font-mono text-[9px] text-white/30 uppercase group-hover:text-[#FF4D00] transition-colors">
                                    {s.label}
                                </span>
                                <span className="font-mono text-[11px] text-white group-hover:translate-x-1 transition-transform duration-200">
                                    {s.val}
                                </span>
                            </a>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ── Footer line ─────────────────────────────── */}
            <div
                className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex justify-between items-center"
                style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
            >
                <p className="font-mono text-[9px] text-white/18">
                    © 2026 PRAJEETH_H // ALL_SYSTEMS_NOMINAL
                </p>
                <p className="font-mono text-[9px] text-white/18">BUILD_V2.5.0-RC</p>
            </div>
        </div>
    );
};

export default Home;
