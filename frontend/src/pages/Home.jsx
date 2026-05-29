import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, ExternalLink, ChevronRight } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import { BackgroundRippleEffect } from '../components/UI/background-ripple-effect';
import { Code, CodeHeader, CodeBlock } from '../components/UI/Code';
import { GeometricSplitText } from '../components/UI/GeometricSplitText';
import TextBorderAnimation from '../components/UI/TextBorderAnimation';
import GithubMorphButton from '../components/UI/GithubMorphButton';
import LinkedinMorphButton from '../components/UI/LinkedinMorphButton';
import SplitText from '../components/animata/text/split-text';
import { PixelatedCanvas } from '../components/UI/pixelated-canvas';
import { Boxes } from '../components/UI/background-boxes';

const HERO_PIXEL_IMAGE = "https://images.unsplash.com/photo-1630487656049-6db93a53a7e9?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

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
            <h2 className="shrink-0">
                <TextBorderAnimation
                    text={title}
                    className="text-3xl sm:text-5xl font-black"
                />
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
            id={`home-project-${id}`}
            className={`home-project-card home-project-card-${idx} paper-card overflow-hidden group cursor-default`}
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
    <div className="home-metric-card bracket-card p-3 bg-paper-dark border border-ink/15">
        <p className="font-label text-[9px] uppercase tracking-[0.2em] text-ink/40 mb-2">{label}</p>
        <p className="font-headline text-2xl font-black text-ink leading-none mb-1">{value}</p>
        {sub && <p className="font-label text-[9px] uppercase tracking-widest text-ink/40">{sub}</p>}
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
            <section className="min-h-[62vh] flex flex-col justify-center relative overflow-hidden py-8" role="region" aria-label="Hero">
                {/* Background interactive grid canvas */}
                <BackgroundRippleEffect
                    gridSize={56}
                    trailLength={3}
                    glowRadius={10}
                    effectColor="rgba(17,17,17,0.24)"
                    className="home-hero-grid"
                    maskImage="linear-gradient(to top, #000 0%, #000 34%, rgba(0,0,0,0.45) 66%, transparent 100%)"
                />

                <div className="relative z-10 pointer-events-none grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_280px] gap-x-8 gap-y-5 items-center">
                    {/* Meta strip */}
                    <FadeUp delay={0.05} className="md:col-start-1">
                        <div className="meta-strip mb-8 pointer-events-auto">
                            <div className="hud-chip-fill hud-chip">AVAILABLE</div>
                            <div className="divider" />
                            <span>B.TECH AI · 2024–2028</span>
                            <div className="divider" />
                            <span>TAMIL NADU, INDIA</span>
                        </div>
                    </FadeUp>

                    {/* Display name */}
                    <FadeUp delay={0.1} className="md:col-start-1">
                        <h1
                            className="dot-matrix cursor-blink mb-2 pointer-events-auto"
                            style={{ letterSpacing: '-0.03em' }}
                        >
                            <SplitText text={displayText} className="text-[inherit]" />
                        </h1>
                    </FadeUp>

                    <FadeUp delay={0.18} className="md:col-start-2 md:row-start-1 md:row-span-5 justify-self-center md:justify-self-end">
                        <div className="home-pixel-panel pointer-events-auto w-full max-w-[280px]">
                            <div className="module-header">
                                <span>VISUAL_SIGNAL</span>
                                <span className="opacity-40">PIXEL_FIELD</span>
                            </div>
                            <div className="border-2 border-ink bg-ink p-2 shadow-paper-lg">
                                <PixelatedCanvas
                                    src={HERO_PIXEL_IMAGE}
                                    width={260}
                                    height={310}
                                    cellSize={4}
                                    dotScale={0.9}
                                    shape="square"
                                    backgroundColor="#000000"
                                    dropoutStrength={0.1}
                                    interactive
                                    distortionStrength={0.1}
                                    distortionRadius={200}
                                    distortionMode="repel"
                                    followSpeed={0.2}
                                    jitterStrength={4}
                                    jitterSpeed={1}
                                    sampleAverage
                                    className="block h-auto max-w-full"
                                />
                            </div>
                        </div>
                    </FadeUp>

                    {/* Role line */}
                    <FadeUp delay={0.25} className="md:col-start-1">
                        <div className="flex items-center gap-3 mb-5 mt-1 pointer-events-auto">
                            <div className="h-[2px] w-10 bg-ink" />
                            <p className="font-headline text-xs sm:text-base font-semibold uppercase tracking-tight text-ink/70">
                                AI &amp; ML Engineer · Python Developer · Full-Stack Builder
                            </p>
                        </div>
                    </FadeUp>

                    {/* CTA row */}
                    <FadeUp delay={0.45} className="md:col-start-1">
                        <div className="flex flex-wrap items-center gap-3 mb-7 pointer-events-auto">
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
                                <GithubMorphButton 
                                    href={socialLinks.github}
                                    buttonClassName="p-3"
                                />
                                <LinkedinMorphButton 
                                    href={socialLinks.linkedin}
                                    buttonClassName="p-3"
                                />
                            </div>
                        </div>
                    </FadeUp>

                    {/* Metrics strip */}
                    <FadeUp delay={0.55} className="md:col-start-1">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pointer-events-auto">
                            <MetricWidget label="Projects" value={portfolioData.projects.length} sub="BUILDS" />
                            <MetricWidget label="Certifications" value={portfolioData.certifications.length} sub="VERIFIED" />
                            <MetricWidget label="Experience" value="01+" sub="POSITIONS" />
                            <MetricWidget label="Status" value="OPEN" sub="FOR_WORK" />
                        </div>
                    </FadeUp>
                </div>
            </section>

            {/* ══ SELECTED WORK ══════════════════════════════ */}
            <section className="mt-14 mb-28">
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
                            className={`home-skill-preview home-skill-preview-${moduleId.replace(/[^a-z0-9]/gi, '').toLowerCase()} paper-card`}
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
            <section className="home-cta-section relative left-1/2 right-1/2 mb-0 w-screen -translate-x-1/2 overflow-visible px-6 pt-20 pb-0 sm:px-10">
                <div className="home-cta-outside-grid z-0 pointer-events-none">
                    <Boxes className="w-full h-full" />
                </div>
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="home-cta-card paper-card bg-paper text-ink p-12 sm:p-16 relative z-10 mx-auto max-w-6xl overflow-hidden mb-0"
                >
                    {/* HUD corners */}
                    <span className="absolute top-4 left-4 z-30 font-label text-[9px] text-ink/45 uppercase tracking-widest">
                        [MODULE: CTA_TERMINAL]
                    </span>
                    <span className="absolute bottom-2 right-4 z-30 font-label text-[9px] text-ink/45 uppercase tracking-widest">
                        &lt;PRIORITY: HIGH&gt;
                    </span>

                    <div className="relative z-30">
                        <p className="font-label text-[10px] uppercase tracking-[0.2em] text-ink/50 mb-4">
                            // OPEN_FOR_COLLABORATION
                        </p>
                        <h2 className="font-headline text-4xl sm:text-6xl font-black uppercase tracking-tight mb-8">
                            LET'S BUILD<br />
                            <span style={{ color: '#00FF41' }}>SOMETHING.</span>
                        </h2>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/contact" className="btn-ink" id="cta-contact-btn">
                                INITIATE_CONTACT <ArrowRight size={16} />
                            </Link>
                            <a
                                href={personal.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-label text-[11px] uppercase tracking-widest text-ink/60 flex items-center gap-2 hover:text-ink transition-colors"
                            >
                                DOWNLOAD_RESUME <ExternalLink size={12} />
                            </a>
                        </div>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default Home;

