import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, ExternalLink, ChevronRight } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import { BackgroundRippleEffect } from '../components/UI/background-ripple-effect';
import { Code, CodeHeader, CodeBlock } from '../components/UI/Code';
import { BorderBeam } from '../components/UI/BorderBeam';
import { GeometricSplitText } from '../components/UI/GeometricSplitText';

/* ── Fade-up wrapper ─────────────────────────────────────── */
const FadeUp = ({ children, delay = 0, className = '' }) => (
    <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
    >
        {children}
    </motion.div>
);

/* ── Section heading with rules ─────────────────────────── */
const SectionRule = ({ label, title }) => (
    <div className="mb-12">
        <p className="font-label text-[10px] uppercase tracking-[0.2em] text-ink/40 mb-3">
            {label}
        </p>
        <div className="flex items-center gap-5">
            <h2 className="font-headline text-3xl sm:text-5xl font-black uppercase tracking-tight text-ink shrink-0">
                {title}
            </h2>
            <div className="flex-1 h-[2px] bg-ink" />
        </div>
    </div>
);

/* ── Module card ─────────────────────────────────────────── */
const ModuleCard = ({ id, title, description, status, tech, idx }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            whileHover={{ x: -3, y: -3 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="paper-card overflow-hidden group cursor-default"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Module header strip */}
            <div className="module-header">
                <span>MODULE_{String(idx).padStart(2, '0')}</span>
                <span className="opacity-40">{status.toUpperCase()}</span>
            </div>

            <div className="p-7">
                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                    {tech.slice(0, 3).map(t => (
                        <span key={t} className="hud-chip">#{t}</span>
                    ))}
                </div>

                <h3 className="font-headline text-2xl font-black uppercase tracking-tight mb-3 text-ink">
                    {title}
                </h3>
                <p className="font-body text-xs leading-relaxed text-ink/60 mb-8">
                    {description}
                </p>

                {/* Footer trace */}
                <div className="flex items-center justify-between pt-4 border-t border-ink/10">
                    <span className="font-label text-[9px] uppercase tracking-widest text-ink/30">
                        ID: 0x{String(id).padStart(4, '0')}
                    </span>
                    <Link
                        to="/projects"
                        className="font-label text-[10px] uppercase tracking-widest text-ink font-bold flex items-center gap-1 hover:gap-3 transition-all"
                    >
                        OPEN <ChevronRight size={12} />
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

/* ── Metric widget ───────────────────────────────────────── */
const MetricWidget = ({ label, value, sub }) => (
    <div className="bracket-card p-6 bg-paper-dark border border-ink/15">
        <p className="font-label text-[9px] uppercase tracking-[0.2em] text-ink/40 mb-2">{label}</p>
        <p className="font-headline text-4xl font-black text-ink leading-none mb-1">{value}</p>
        {sub && <p className="font-label text-[10px] uppercase tracking-widest text-ink/40">{sub}</p>}
    </div>
);

/* ═══════════════════════════════════════════════════════════
   HOME PAGE
   ═══════════════════════════════════════════════════════════ */
const Home = () => {
    const { personal, projects, socialLinks } = portfolioData;
    const [displayText, setDisplayText] = useState('');
    const fullText = personal.name.toUpperCase();
    const idx = useRef(0);

    /* Typewriter on mount */
    useEffect(() => {
        const id = setInterval(() => {
            setDisplayText(fullText.slice(0, idx.current + 1));
            idx.current++;
            if (idx.current >= fullText.length) clearInterval(id);
        }, 80);
        return () => clearInterval(id);
    }, []);

    return (
        <div className="max-w-6xl mx-auto px-6 sm:px-10 pt-20">
            {/* ══ HERO ═══════════════════════════════════════ */}
            <section className="min-h-[85vh] flex flex-col justify-center relative overflow-hidden" role="region" aria-label="Hero">
                {/* Background Ripple canvas element for interactive grid clicking */}
                <div className="absolute inset-0 z-0 opacity-40">
                    <BackgroundRippleEffect rows={8} cols={20} cellSize={65} />
                </div>

                <div className="relative z-10">
                    {/* Meta strip */}
                    <FadeUp delay={0.05}>
                        <div className="meta-strip mb-8">
                            <div className="hud-chip-fill hud-chip">AVAILABLE</div>
                            <div className="divider" />
                            <span>B.TECH AI · 2024–2028</span>
                            <div className="divider" />
                            <span>TAMIL NADU, INDIA</span>
                        </div>
                    </FadeUp>

                    {/* Display name */}
                    <FadeUp delay={0.1}>
                        <h1
                            className="dot-matrix cursor-blink mb-2"
                            style={{ letterSpacing: '-0.03em' }}
                        >
                            {displayText}
                        </h1>
                    </FadeUp>

                    {/* Role line */}
                    <FadeUp delay={0.25}>
                        <div className="flex items-center gap-4 mb-10 mt-4">
                            <div className="h-[2px] w-12 bg-ink" />
                            <p className="font-headline text-lg sm:text-2xl font-semibold uppercase tracking-tight text-ink/70">
                                AI &amp; ML Engineer · Python Developer · Full-Stack Builder
                            </p>
                        </div>
                    </FadeUp>

                    {/* Typewriter bio */}
                    <FadeUp delay={0.35}>
                        <div className="max-w-2xl mb-12">
                            <Code code={personal.about} className="border border-ink bg-paper shadow-hard select-none">
                                <CodeHeader title="SYSTEM.BRIEF" copyButton={false} />
                                <CodeBlock lang="javascript" writing={true} duration={3500} delay={600} />
                            </Code>
                        </div>
                    </FadeUp>

                    {/* CTA row */}
                    <FadeUp delay={0.45}>
                        <div className="flex flex-wrap items-center gap-4 mb-16">
                            <Link to="/projects" className="btn-ink" id="hero-projects-btn">
                                VIEW_WORK <ArrowRight size={16} />
                            </Link>
                            <a
                                href={personal.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                id="hero-resume-btn"
                                className="inline-block"
                            >
                                <GeometricSplitText text="HIRE ME" />
                            </a>
                            <div className="flex items-center gap-3 ml-2">
                                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer"
                                    className="w-10 h-10 border-2 border-ink flex items-center justify-center hover:bg-ink hover:text-paper transition-all"
                                    id="hero-github-btn"
                                >
                                    <Github size={16} />
                                </a>
                                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer"
                                    className="w-10 h-10 border-2 border-ink flex items-center justify-center hover:bg-ink hover:text-paper transition-all"
                                    id="hero-linkedin-btn"
                                >
                                    <Linkedin size={16} />
                                </a>
                            </div>
                        </div>
                    </FadeUp>

                    {/* Metrics strip */}
                    <FadeUp delay={0.55}>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <MetricWidget label="Projects" value={portfolioData.projects.length} sub="BUILDS" />
                            <MetricWidget label="Certifications" value={portfolioData.certifications.length} sub="VERIFIED" />
                            <MetricWidget label="Experience" value="01+" sub="POSITIONS" />
                            <MetricWidget label="Status" value="OPEN" sub="FOR_WORK" />
                        </div>
                    </FadeUp>
                </div>
            </section>

            {/* ══ SELECTED WORK ══════════════════════════════ */}
            <section className="mt-32 mb-28">
                <SectionRule label="// [01] SELECTED_WORK" title="PROJECTS" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.slice(0, 4).map((p, i) => (
                        <motion.div
                            key={p.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <ModuleCard {...p} idx={i + 1} />
                        </motion.div>
                    ))}
                </div>
                <div className="mt-8 flex justify-end">
                    <Link to="/projects" className="btn-ghost" id="all-projects-btn">
                        ALL_PROJECTS <ArrowRight size={14} />
                    </Link>
                </div>
            </section>

            {/* ══ EXPERTISE QUICK ════════════════════════════ */}
            <section className="mb-28">
                <SectionRule label="// [02] TECHNICAL_STACK" title="SKILLS" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        {
                            id: 'skills-ai',
                            label: 'AI / ML', moduleId: '0xA1',
                            items: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenCV', 'Pandas'],
                        },
                        {
                            id: 'skills-web',
                            label: 'FULL-STACK', moduleId: '0xB2',
                            items: ['React', 'Next.js', 'FastAPI', 'Node.js', 'Django'],
                        },
                        {
                            id: 'skills-infra',
                            label: 'INFRA / DATA', moduleId: '0xC3',
                            items: ['Docker', 'Azure', 'MongoDB', 'PostgreSQL', 'Redis'],
                        },
                    ].map(({ id, label, moduleId, items }) => (
                        <motion.div
                            key={id}
                            id={id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.5 }}
                            className="paper-card"
                        >
                            <div className="module-header">
                                <span>{label}</span>
                                <span className="opacity-40">{moduleId}</span>
                            </div>
                            <div className="p-6 space-y-2">
                                {items.map(item => (
                                    <div key={item}
                                        className="flex items-center justify-between border-b border-ink/8 pb-2">
                                        <span className="font-body text-xs text-ink/70">{item}</span>
                                        <ChevronRight size={10} className="text-ink/20" />
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
                <div className="mt-6 flex justify-end">
                    <Link to="/skills" className="btn-ghost" id="all-skills-btn">
                        FULL_STACK <ArrowRight size={14} />
                    </Link>
                </div>
            </section>

            {/* ══ CTA BAND ════════════════════════════════════ */}
            <section className="mb-24">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="bg-ink text-paper p-12 sm:p-16 relative overflow-hidden"
                    style={{ boxShadow: '0 0 0 2px #111111' }}
                >
                    {/* Animated green beam running along the edges of the ink band */}
                    <BorderBeam borderWidth={3} duration={10} colorFrom="#00FF41" />

                    {/* HUD corners */}
                    <span className="absolute top-4 left-4 font-label text-[9px] text-paper/20 uppercase tracking-widest">
                        [MODULE: CTA_TERMINAL]
                    </span>
                    <span className="absolute bottom-4 right-4 font-label text-[9px] text-paper/20 uppercase tracking-widest">
                        &lt;PRIORITY: HIGH&gt;
                    </span>

                    <p className="font-label text-[10px] uppercase tracking-[0.2em] text-paper/40 mb-4">
                        // OPEN_FOR_COLLABORATION
                    </p>
                    <h2 className="font-headline text-4xl sm:text-6xl font-black uppercase tracking-tight mb-8">
                        LET'S BUILD<br />
                        <span style={{ color: '#00FF41' }}>SOMETHING.</span>
                    </h2>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/contact" className="btn-ghost border-paper text-paper hover:bg-paper hover:text-ink" id="cta-contact-btn">
                            INITIATE_CONTACT <ArrowRight size={16} />
                        </Link>
                        <a
                            href={personal.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-label text-[11px] uppercase tracking-widest text-paper/60 flex items-center gap-2 hover:text-paper transition-colors"
                        >
                            DOWNLOAD_RESUME <ExternalLink size={12} />
                        </a>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default Home;

