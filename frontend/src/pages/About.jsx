import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, GraduationCap, Briefcase, ExternalLink } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import { PixelatedCanvas } from '../components/UI/pixelated-canvas';
import { InteractiveCard } from '../components/UI/InteractiveCard';
import TextBorderAnimation from '../components/UI/TextBorderAnimation';
import NeuFollowButton from '../components/UI/NeuFollowButton';

const FadeUp = ({ children, delay = 0, className = '' }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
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

const About = () => {
    const { personal, education, experience, certifications, projects } = portfolioData;

    const principles = [
        {
            id: 'principle-precision',
            title: 'PRECISION',
            body: 'Code is the infrastructure of the future. I build with structural integrity — every component, every function, intentional.',
        },
        {
            id: 'principle-impact',
            title: 'IMPACT',
            body: 'Innovation is worthless if it does not solve real problems. I focus on outcomes, not just outcomes.',
        },
        {
            id: 'principle-learning',
            title: 'ITERATION',
            body: 'Technology evolves fast. I embrace continuous learning, rapid prototyping, and evidence-based decision making.',
        },
    ];

    return (
        <div className="max-w-6xl mx-auto px-6 sm:px-10 pt-20" role="main">
            <title>About · Prajeeth H</title>

            {/* ══ PERSONA ════════════════════════════════════ */}
            <section className="mb-28" aria-label="About Me">
                <FadeUp>
                    <SectionRule label="// [01] IDENTITY_FILE" title="ABOUT" />
                </FadeUp>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left: photo + quick facts */}
                    <FadeUp delay={0.1} className="lg:col-span-4">
                        {/* Photo block */}
                        <div className="paper-card overflow-hidden mb-6 relative">
                            <div className="module-header">
                                <span>IDENTITY_SCAN</span>
                                <span className="opacity-40">PRAJEETH_H</span>
                            </div>
                            <div className="relative overflow-hidden flex items-center justify-center bg-paper-mid" style={{ height: 300 }}>
                                <PixelatedCanvas
                                    src="https://i.pravatar.cc/600?u=prajeeth"
                                    width={400}
                                    height={300}
                                    cellSize={4}
                                    interactive={true}
                                    distortionMode="swirl"
                                    backgroundColor="#FDFBF7"
                                    grayscale={true}
                                />
                                {/* Caption card pinned bottom */}
                                <div className="absolute bottom-0 left-0 right-0 bg-ink/90 p-3 z-10">
                                    <p className="font-label text-[9px] uppercase tracking-widest text-paper/60">
                                        // IDENTITY SCAN_ACTIVE
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Quick-facts */}
                        <div className="space-y-2">
                            {[
                                { icon: MapPin,        text: personal.location,              id: 'fact-location' },
                                { icon: GraduationCap, text: `${education.degree} · ${education.duration}`, id: 'fact-edu' },
                                { icon: Briefcase,     text: 'Internshala Student Partner', id: 'fact-role' },
                            ].map(({ icon: Icon, text, id }) => (
                                <div key={id} id={id}
                                    className="flex items-center gap-3 p-3 border border-ink/15 bg-white">
                                    <Icon size={14} className="text-ink shrink-0" />
                                    <span className="font-body text-xs text-ink/70">{text}</span>
                                </div>
                            ))}
                        </div>

                        <a
                            href={personal.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-ink w-full justify-center mt-6 block text-center"
                            id="about-resume-btn"
                        >
                            DOWNLOAD_RESUME <ExternalLink size={14} />
                        </a>
                    </FadeUp>


                    {/* Right: bio + principles */}
                    <div className="lg:col-span-8 space-y-6">
                        <FadeUp delay={0.15}>
                            <div className="paper-card">
                                <div className="module-header">
                                    <span>BRIEF.TXT</span>
                                    <span className="opacity-40">OPEN</span>
                                </div>
                                <div className="p-8">
                                    <p className="font-body text-sm leading-relaxed text-ink/70">
                                        {personal.about}
                                    </p>
                                </div>
                            </div>
                        </FadeUp>

                        <FadeUp delay={0.2}>
                            <div className="paper-card">
                                <div className="module-header">
                                    <span>STAY_CONNECTED</span>
                                    <span className="opacity-40">FOLLOW</span>
                                </div>
                                <div className="p-8">
                                    <p className="font-body text-sm leading-relaxed text-ink/70 mb-6">
                                        Get updates on new projects, insights, and innovations. Subscribe to stay in the loop.
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <NeuFollowButton 
                                            activeLabel="SUBSCRIBED"
                                            inactiveLabel="FOLLOW"
                                            className="font-label text-[10px]"
                                        />
                                    </div>
                                </div>
                            </div>
                        </FadeUp>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {principles.map((card, i) => (
                                <FadeUp key={card.id} delay={0.2 + i * 0.1}>
                                    <div
                                        id={card.id}
                                        className="bracket-card p-6 bg-white border border-ink/15 group cursor-default hover:bg-ink hover:text-paper transition-all"
                                        style={{ boxShadow: 'var(--shadow-sm)' }}
                                    >
                                        <p className="font-label text-[9px] uppercase tracking-widest text-ink/30 group-hover:text-paper/40 mb-3">
                                            PRINCIPLE_{String(i + 1).padStart(2, '0')}
                                        </p>
                                        <h4 className="font-headline text-base font-black uppercase mb-2">
                                            {card.title}
                                        </h4>
                                        <p className="font-body text-[11px] leading-relaxed text-ink/60 group-hover:text-paper/70">
                                            {card.body}
                                        </p>
                                    </div>
                                </FadeUp>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ══ STATS ═══════════════════════════════════════ */}
            <section className="mb-28" aria-label="Statistics">
                <FadeUp>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                            { label: 'Projects_Built', value: projects.length, id: 'stat-projects' },
                            { label: 'Certifications', value: certifications.length, id: 'stat-certs' },
                            { label: 'Experience',     value: '01+', id: 'stat-exp' },
                            { label: 'System_Status',  value: 'ACTIVE', id: 'stat-status' },
                        ].map(({ label, value, id }, i) => (
                            <div key={id} id={id}
                                className="paper-card p-6 text-center">
                                <p className="font-label text-[9px] uppercase tracking-widest text-ink/30 mb-2">
                                    {label}
                                </p>
                                <p className="font-headline text-4xl sm:text-5xl font-black text-ink">
                                    {value}
                                </p>
                            </div>
                        ))}
                    </div>
                </FadeUp>
            </section>

            {/* ══ EXPERIENCE LOG ═════════════════════════════ */}
            <section className="mb-28" aria-label="Work Experience">
                <FadeUp>
                    <SectionRule label="// [02] EXPERIENCE_LOG" title="HISTORY" />
                </FadeUp>

                <div className="space-y-5">
                    {experience.map((exp, i) => (
                        <FadeUp key={exp.id} delay={i * 0.1}>
                            <InteractiveCard
                                tiltStrength={6}
                                className="overflow-hidden grid grid-cols-1 md:grid-cols-12"
                                id={`exp-${exp.id}`}
                            >
                                {/* Duration badge */}
                                <div className="md:col-span-2 bg-ink text-paper p-6 flex items-center justify-center">
                                    <span className="font-label text-[9px] uppercase tracking-widest text-paper/60 text-center leading-loose">
                                        {exp.duration.replace(' – ', '\n')}
                                    </span>
                                </div>
                                {/* Content */}
                                <div className="md:col-span-10 p-8">
                                    <div className="flex items-start justify-between gap-4 mb-2">
                                        <h3 className="font-headline text-xl font-black uppercase tracking-tight">
                                            {exp.title}
                                        </h3>
                                        {exp.current && (
                                            <span className="hud-chip hud-chip-green shrink-0">CURRENT</span>
                                        )}
                                    </div>
                                    <p className="font-label text-[10px] uppercase tracking-widest text-ink/40 mb-4">
                                        {exp.company}
                                    </p>
                                    <p className="font-body text-xs leading-relaxed text-ink/60">
                                        {exp.description}
                                    </p>
                                </div>
                            </InteractiveCard>
                        </FadeUp>
                    ))}
                </div>
            </section>

            {/* ══ EDUCATION ══════════════════════════════════ */}
            <section className="mb-24" aria-label="Education">
                <FadeUp>
                    <SectionRule label="// [03] EDUCATION_LOG" title="EDUCATION" />
                </FadeUp>

                <FadeUp delay={0.1}>
                    <div className="paper-card overflow-hidden" id="education-block">
                        <div className="module-header">
                            <span>ACADEMIC_RECORD</span>
                            <span className="opacity-40">ST_JOSEPH</span>
                        </div>
                        <div className="p-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
                            {[
                                { label: 'DEGREE',      value: education.degree },
                                { label: 'INSTITUTION', value: education.institution },
                                { label: 'DURATION',    value: education.duration },
                            ].map(({ label, value }) => (
                                <div key={label}>
                                    <p className="font-label text-[9px] uppercase tracking-widest text-ink/30 mb-2">
                                        {label}
                                    </p>
                                    <p className="font-headline text-base font-bold uppercase">
                                        {value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </FadeUp>
            </section>
        </div>
    );
};

export default About;
