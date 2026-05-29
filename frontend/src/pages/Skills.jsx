import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, CheckCircle } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import { GlowingCard } from '../components/UI/GlowingCards';
import TextBorderAnimation from '../components/UI/TextBorderAnimation';
import StripeBackground from '../components/UI/StripeBackground';
import Marquee from '../components/animata/container/marquee';

const FadeUp = ({ children, delay = 0, className = '' }) => (
    <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
    >
        {children}
    </motion.div>
);

const SectionRule = ({ label, title }) => (
    <div className="mb-12">
        <p className="font-label text-[10px] uppercase tracking-[0.2em] text-ink/40 mb-3">{label}</p>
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

/* ── Skill section card ──────────────────────────────────── */
const SkillSection = ({ title, icon, items, moduleId, glowColor, accentClass = '' }) => {
    return (
        <GlowingCard className={`skill-section-card ${accentClass} overflow-hidden h-full`} glowColor={glowColor}>
            <div className="module-header">
                <div className="flex items-center gap-3">
                    <span>{icon}</span>
                    <span>{title}</span>
                </div>
                <span className="opacity-40 font-label text-[9px] uppercase tracking-widest">
                    {moduleId}
                </span>
            </div>

            <div className="p-6 space-y-3">
                {items.map((skill) => (
                    <div
                        key={skill.name}
                        className="group cursor-default"
                        id={`skill-${skill.name.replace(/[^a-z0-9]/gi, '-').toLowerCase()}`}
                    >
                        <div className="flex items-center justify-between py-2 border-b border-ink/8 group-hover:border-ink/25 transition-colors">
                            <div className="flex items-center gap-3">
                                <span className="text-xl">{skill.icon}</span>
                                <span className="font-body text-sm font-semibold text-ink/80 group-hover:text-ink transition-colors">
                                    {skill.name}
                                </span>
                            </div>
                            <span className="font-label text-[9px] text-ink/30 uppercase tracking-widest hidden sm:block">
                                {skill.description}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </GlowingCard>
    );
};

/* ── Certification card ──────────────────────────────────── */
const CertCard = ({ cert, idx }) => (
    <motion.div
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.4, delay: idx * 0.05 }}
        className="cert-list-card paper-card overflow-hidden flex group hover:bg-ink hover:text-paper transition-all"
        id={`cert-${cert.id}`}
    >
        {/* Icon column */}
        <div className="w-16 shrink-0 bg-paper-dark group-hover:bg-ink/80 flex items-center justify-center border-r border-ink/10 group-hover:border-paper/10 transition-all">
            <span className="text-xl">{cert.icon}</span>
        </div>
        {/* Content */}
        <div className="p-5 flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-1">
                <h3 className="font-headline text-sm font-bold uppercase tracking-tight leading-snug">
                    {cert.title}
                </h3>
                <CheckCircle size={13} className="shrink-0 mt-0.5 text-ink/30 group-hover:text-paper/50" style={{ color: '#00FF41' }} />
            </div>
            <p className="font-label text-[9px] uppercase tracking-widest text-ink/40 group-hover:text-paper/40 mb-3">
                {cert.issuer} // {cert.date}
            </p>
            <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[9px] uppercase tracking-widest text-ink/50 group-hover:text-paper/60 flex items-center gap-1 hover:gap-2 transition-all"
                onClick={e => e.stopPropagation()}
            >
                VERIFY <ExternalLink size={10} />
            </a>
        </div>
    </motion.div>
);

const CertificateMarquee = ({ certifications }) => (
    <FadeUp delay={0.1}>
        <div className="cert-marquee-card mb-8 paper-card overflow-hidden">
            <div className="module-header">
                <span>CERT_MARQUEE</span>
                <span className="opacity-40">PAUSE_ON_HOVER</span>
            </div>
            <Marquee
                repeat={3}
                pauseOnHover
                className="h-44 bg-paper-dark [--duration:32s] [--gap:16px]"
            >
                {certifications.map((cert, idx) => (
                    <a
                        key={cert.id}
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-72 shrink-0 border-2 border-ink bg-paper p-5 shadow-[4px_4px_0px_0px_var(--ink)] transition-transform hover:-translate-y-1"
                    >
                        <div className="flex items-start justify-between gap-3 mb-4">
                            <span
                                className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-ink bg-paper-dark text-xl"
                                style={{ boxShadow: `3px 3px 0px 0px ${cert.color || '#00FF41'}` }}
                            >
                                {cert.icon}
                            </span>
                            <span className="font-label text-[9px] uppercase tracking-widest text-ink/35">
                                {String(idx + 1).padStart(2, '0')} / {cert.date}
                            </span>
                        </div>
                        <h3 className="font-headline text-sm font-black uppercase tracking-tight text-ink leading-snug mb-3">
                            {cert.title}
                        </h3>
                        <div className="flex items-center justify-between gap-3 border-t border-ink/10 pt-3">
                            <span className="font-label text-[9px] uppercase tracking-widest text-ink/45">
                                {cert.issuer}
                            </span>
                            <ExternalLink size={12} className="text-ink/35" />
                        </div>
                    </a>
                ))}
            </Marquee>
            <div className="border-t border-ink/10 bg-paper px-5 py-3">
                <p className="font-label text-[9px] uppercase tracking-widest text-ink/35">
                    Certifications scroll horizontally. Hover to pause and inspect.
                </p>
            </div>
        </div>
    </FadeUp>
);

/* ═══════════════════════════════════════════════════════════
   SKILLS PAGE
═══════════════════════════════════════════════════════════ */
const Skills = () => {
    const { skills, certifications } = portfolioData;

    const skillSections = [
        {
            title: 'LANGUAGES',
            icon: '🔌',
            moduleId: '0xL1',
            glowColor: 'rgba(0, 255, 65, 0.16)',
            accentClass: 'skill-accent-red',
            items: skills.languages,
        },
        {
            title: 'FRONTEND',
            icon: '⚛️',
            moduleId: '0xF2',
            glowColor: 'rgba(10, 102, 194, 0.14)',
            accentClass: 'skill-accent-blue',
            items: skills.frontend,
        },
        {
            title: 'BACKEND & APIs',
            icon: '🚂',
            moduleId: '0xB3',
            glowColor: 'rgba(255, 161, 22, 0.16)',
            accentClass: 'skill-accent-green',
            items: skills.backend,
        },
        {
            title: 'DATABASES',
            icon: '🗄️',
            moduleId: '0xD4',
            glowColor: 'rgba(168, 85, 247, 0.13)',
            accentClass: 'skill-accent-yellow',
            items: skills.databases,
        },
        {
            title: 'DEVOPS & TOOLS',
            icon: '⚙️',
            moduleId: '0xO5',
            glowColor: 'rgba(17, 17, 17, 0.10)',
            accentClass: 'skill-accent-red',
            items: skills.devops,
        },
        {
            title: 'AI & ML',
            icon: '🧠',
            moduleId: '0xA6',
            glowColor: 'rgba(236, 72, 153, 0.13)',
            accentClass: 'skill-accent-blue',
            items: skills.aiml,
        },
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-20 pb-20" role="main">
            <title>Skills · Prajeeth H</title>

            {/* ── Header */}
            <FadeUp>
                <SectionRule label="// [04] EXPERTISE_MAP" title="SKILLS" />
            </FadeUp>

            {/* ── Skill sections grid */}
            <section className="mb-28" aria-label="Technical Skills">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillSections.map((section, i) => (
                        <FadeUp key={section.title} delay={i * 0.08}>
                            <SkillSection {...section} />
                        </FadeUp>
                    ))}
                </div>
            </section>

            {/* ── Certifications */}
            <section aria-label="Certifications">
                <FadeUp>
                    <SectionRule label="// [05] VERIFIED_CREDENTIALS" title="CERTS" />
                </FadeUp>

                <CertificateMarquee certifications={certifications} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {certifications.map((cert, idx) => (
                        <CertCard key={cert.id} cert={cert} idx={idx} />
                    ))}
                </div>

                {/* Cert count strip */}
                <FadeUp delay={0.2}>
                    <div className="mt-8 p-5 bg-paper-dark border border-ink/10 flex items-center justify-between">
                        <span className="font-label text-[9px] uppercase tracking-widest text-ink/40">
                            TOTAL_CREDENTIALS
                        </span>
                        <span
                            className="font-headline text-2xl font-black"
                            style={{ color: '#00FF41' }}
                        >
                            {certifications.length}
                        </span>
                    </div>
                </FadeUp>
            </section>
        </div>
    );
};

export default Skills;
