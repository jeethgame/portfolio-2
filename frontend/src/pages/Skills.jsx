import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, CheckCircle } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import { GlowingCard } from '../components/UI/GlowingCards';
import TextBorderAnimation from '../components/UI/TextBorderAnimation';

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
            <h2 className="font-headline text-3xl sm:text-5xl font-black uppercase tracking-tight text-ink shrink-0">
                {title}
            </h2>
            <div className="flex-1 h-[2px] bg-ink" />
        </div>
    </div>
);

/* ── Skill section card ──────────────────────────────────── */
const SkillSection = ({ title, icon, items, moduleId }) => {
    const [activeSkill, setActiveSkill] = useState(null);

    return (
        <GlowingCard className="overflow-hidden">
            <div className="module-header">
                <div className="flex items-center gap-3">
                    <span>{icon}</span>
                    <span>{title}</span>
                </div>
                <span className="opacity-40 font-label text-[9px]">{moduleId}</span>
            </div>

            <div className="p-5 space-y-1">
                {items.map((skill, i) => (
                    <div
                        key={skill.name}
                        className="group cursor-default"
                        onMouseEnter={() => setActiveSkill(skill.name)}
                        onMouseLeave={() => setActiveSkill(null)}
                        id={`skill-${skill.name.replace(/[^a-z0-9]/gi, '-').toLowerCase()}`}
                    >
                        <div className="flex items-center justify-between py-2 border-b border-ink/8 group-hover:border-ink/25 transition-colors">
                            <div className="flex items-center gap-3">
                                <span className="text-base">{skill.icon}</span>
                                <div>
                                    <span className="font-body text-xs font-bold text-ink/80 group-hover:text-ink transition-colors">
                                        {skill.name}
                                    </span>
                                    <span className="font-label text-[9px] text-ink/30 ml-2">
                                        v{skill.version}
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="font-label text-[9px] text-ink/30 uppercase tracking-widest hidden sm:block">
                                    {skill.description}
                                </span>
                                {/* Level bar */}
                                <div className="metric-bar w-16 hidden sm:block">
                                    <motion.div
                                        className="metric-bar-fill"
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.8, delay: i * 0.05 }}
                                    />
                                </div>
                                <span className="font-label text-[9px] text-ink/40 w-6 text-right">
                                    {skill.level}
                                </span>
                            </div>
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
        className="paper-card overflow-hidden flex group hover:bg-ink hover:text-paper transition-all"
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
            items: skills.languages,
        },
        {
            title: 'FRONTEND',
            icon: '⚛️',
            moduleId: '0xF2',
            items: skills.frontend,
        },
        {
            title: 'BACKEND & APIs',
            icon: '🚂',
            moduleId: '0xB3',
            items: skills.backend,
        },
        {
            title: 'DATABASES',
            icon: '🗄️',
            moduleId: '0xD4',
            items: skills.databases,
        },
        {
            title: 'DEVOPS & TOOLS',
            icon: '⚙️',
            moduleId: '0xO5',
            items: skills.devops,
        },
        {
            title: 'AI & ML',
            icon: '🧠',
            moduleId: '0xA6',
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

            {/* ── Tech summary strip */}
            <FadeUp>
                <div className="mb-24 paper-card overflow-hidden" id="tech-summary">
                    <div className="module-header">
                        <span>STACK_SUMMARY</span>
                        <span className="opacity-40">CURRENT_2026</span>
                    </div>
                    <div className="p-8 flex flex-wrap gap-2">
                        {[
                            ...skills.languages,
                            ...skills.frontend,
                            ...skills.backend,
                            ...skills.databases,
                            ...skills.devops,
                            ...skills.aiml,
                        ].map(skill => (
                            <span key={skill.name} className="skill-pill text-[9px]">
                                {skill.icon} {skill.name}
                            </span>
                        ))}
                    </div>
                </div>
            </FadeUp>

            {/* ── Certifications */}
            <section aria-label="Certifications">
                <FadeUp>
                    <SectionRule label="// [05] VERIFIED_CREDENTIALS" title="CERTS" />
                </FadeUp>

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