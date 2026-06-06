import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, ExternalLink, ChevronRight } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import { BackgroundRippleEffect } from '../components/UI/background-ripple-effect';
import TextBorderAnimation from '../components/UI/TextBorderAnimation';
import GithubMorphButton from '../components/UI/GithubMorphButton';
import LinkedinMorphButton from '../components/UI/LinkedinMorphButton';
import { GlowingCards, GlowingCard } from '../components/UI/GlowingCards';
import SplitText from '../components/animata/text/split-text';
import { GlareCard } from '../components/UI/glare-card';
import { Boxes } from '../components/UI/background-boxes';

const HERO_PIXEL_IMAGE = "/imgs/home-display-card.png";
const HERO_COLOR_SOLID_IMAGE = "/imgs/home-display-card-color-solid.png";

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
const ModuleCard = ({ id, title, description, status, tech, idx, preview }) => {
    return (
        <motion.div
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            id={`home-project-${id}`}
            className={`home-project-card home-project-card-${idx}`}
        >
            <div className="home-project-visual rounded-lg">
                <div className="home-project-browser-head">
                    <span className="home-project-browser-dot bg-[#FF5F57]" />
                    <span className="home-project-browser-dot bg-[#FEBC2E]" />
                    <span className="home-project-browser-dot bg-[#28C840]" />
                    <span className="home-project-browser-url">
                        {`${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.app`}
                    </span>
                </div>
                <div className="home-project-preview-viewport">
                    {preview ? (
                        <img
                            src={preview}
                            alt={`${title} preview`}
                            className="home-project-preview-image"
                        />
                    ) : (
                        <div className="home-project-visual-grid" />
                    )}
                </div>
                <span className="home-project-module">MODULE_{String(idx).padStart(2, '0')}</span>
                <span className="home-project-status">{status.toUpperCase()}</span>
            </div>

            <div className="home-project-info">
                <div className="home-project-title-row">
                    <h3 className="home-project-title text-nowrap">
                        {title}
                    </h3>
                    <Link
                        to="/projects"
                        aria-label={`Open ${title}`}
                        className="home-project-hover"
                    >
                        <ArrowRight size={28} strokeWidth={2} />
                    </Link>
                </div>

                <p className="home-project-description">
                    {description}
                </p>

                <div className="home-project-types">
                    {tech.slice(0, 3).map(t => (
                        <span key={t} className="home-project-type">• {t}</span>
                    ))}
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
        <div className="mx-auto w-full max-w-[1500px] px-5 pt-20 sm:px-8 lg:px-12 2xl:px-8">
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

                <div className="relative z-10 pointer-events-none grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_340px] gap-x-8 xl:gap-x-14 gap-y-5 items-center">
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
                        <div className="home-glare-tilt-container pointer-events-auto">
                            <GlareCard className="home-glare-card flex aspect-square w-[300px] max-w-full flex-col items-center justify-center xl:w-[360px]">
                                <img
                                    src={HERO_PIXEL_IMAGE}
                                    alt={`${personal.name} portrait`}
                                    className="home-display-image home-display-image-mono h-full w-full object-cover"
                                    draggable="false"
                                />
                                <img
                                    src={HERO_COLOR_SOLID_IMAGE}
                                    alt={`${personal.name} portrait in color solid theme`}
                                    className="home-display-image home-display-image-color h-full w-full object-cover"
                                    draggable="false"
                                />
                            </GlareCard>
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
                            <Link to="/projects" className="home-view-work-btn" id="hero-projects-btn">
                                VIEW_WORK <ArrowRight size={16} />
                            </Link>
                            <a
                                href={personal.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                id="hero-resume-btn"
                                className="button"
                            >
                                HIRE ME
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
                <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-6">
                    {projects.slice(0, 4).map((p, i) => (
                        <motion.div
                            key={p.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <ModuleCard {...p} idx={i + 1} preview={p.preview} />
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
                <GlowingCards className="grid-cols-1 md:grid-cols-3">
                    {[
                        {
                            id: 'skills-ai',
                            label: 'AI / ML', moduleId: '0xA1',
                            glowColor: 'rgba(22, 163, 74, 0.24)',
                            borderColor: '#16A34A',
                            items: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Hugging Face', 'Pandas'],
                        },
                        {
                            id: 'skills-web',
                            label: 'FULL-STACK', moduleId: '0xB2',
                            glowColor: 'rgba(37, 99, 235, 0.24)',
                            borderColor: '#2563EB',
                            items: ['React', 'Next.js', 'FastAPI', 'Express', 'Django'],
                        },
                        {
                            id: 'skills-infra',
                            label: 'INFRA / DATA', moduleId: '0xC3',
                            glowColor: 'rgba(255, 82, 82, 0.24)',
                            borderColor: '#FF5252',
                            items: ['Docker', 'Azure', 'MongoDB', 'PostgreSQL', 'Redis'],
                        },
                    ].map(({ id, label, moduleId, glowColor, borderColor, items }) => {
                        const skillIconMap = {};
                        Object.values(portfolioData.skills).flat().forEach(s => { skillIconMap[s.name] = s.icon; });
                        const getIcon = name => {
                            const icon = skillIconMap[name];
                            return icon && (icon.endsWith('.png') || icon.endsWith('.svg'))
                                ? icon : null;
                        };
                        return (
                        <motion.div
                            key={id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.5 }}
                        >
                            <GlowingCard
                                id={id}
                                glowColor={glowColor}
                                borderColor={borderColor}
                                className={`home-skill-preview home-skill-preview-${moduleId.replace(/[^a-z0-9]/gi, '').toLowerCase()} h-full`}
                            >
                                <div className="module-header">
                                    <span>{label}</span>
                                    <span className="opacity-40">{moduleId}</span>
                                </div>
                                <div className="p-6 space-y-2">
                                    {items.map(item => (
                                        <div key={item}
                                            className="flex items-center justify-between border-b border-ink/8 pb-2">
                                            <div className="flex items-center gap-2">
                                                {getIcon(item) && (
                                                    <img src={getIcon(item)} alt={item} className="w-4 h-4" />
                                                )}
                                                <span className="font-body text-xs text-ink/70">{item}</span>
                                            </div>
                                            <ChevronRight size={10} className="text-ink/20" />
                                        </div>
                                    ))}
                                </div>
                            </GlowingCard>
                        </motion.div>
                        );
                    })}
                </GlowingCards>
                <div className="mt-6 flex justify-end">
                    <Link to="/skills" className="btn-ghost" id="all-skills-btn">
                        FULL_STACK <ArrowRight size={14} />
                    </Link>
                </div>
            </section>

            {/* ══ CODING PROFILES ════════════════════════════ */}
            <section className="mb-28">
                <SectionRule label="// [03] CODING_PROFILES" title="PROFILES" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[{
                        src: "/imgs/devCard.png",
                        alt: "Development stats card"
                    }, {
                        src: "/imgs/profileCard.png",
                        alt: "Coding profile card"
                    }].map((card, i) => (
                        <motion.div
                            key={card.src}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="home-glare-tilt-container"
                        >
                            <GlareCard className="home-glare-card home-glare-card-naked w-fit mx-auto">
                                <img
                                    src={card.src}
                                    alt={card.alt}
                                    className="h-auto max-w-full max-h-[420px]"
                                    draggable="false"
                                />
                            </GlareCard>
                        </motion.div>
                    ))}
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
                    className="home-cta-card paper-card bg-paper text-ink p-12 sm:p-16 relative z-10 mx-auto w-full max-w-[1500px] overflow-hidden mb-0"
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

