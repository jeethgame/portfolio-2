import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, GraduationCap, Briefcase, ExternalLink } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import TextBorderAnimation from '../components/UI/TextBorderAnimation';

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

const About = () => {
    const { personal, education, experience } = portfolioData;
    const educationList = Array.isArray(education) ? education : [education];
    const latestEducation = educationList[0];

    return (
        <div className="mx-auto w-full max-w-[1500px] px-5 pt-20 pb-20 sm:px-8 lg:px-12 2xl:px-8" role="main">
            <title>About · Prajeeth H</title>

            {/* ══ INTRO ══════════════════════════════════════ */}
            <section className="mb-28" aria-label="About Me">
                <FadeUp>
                    <SectionRule label="// [01] ABOUT" title="WHO I AM" />
                </FadeUp>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                    {/* Left: Essentials */}
                    <FadeUp delay={0.1} className="lg:col-span-1">
                        <div className="space-y-4">
                            {[
                                { icon: MapPin,        label: 'LOCATION',      value: personal.location },
                                { icon: GraduationCap, label: 'EDUCATION',     value: `${latestEducation.degree}` },
                                { icon: Briefcase,     label: 'CURRENT ROLE',  value: 'Full-Stack Developer' },
                            ].map(({ icon: Icon, label, value }, idx) => (
                                <FadeUp key={label} delay={0.15 + idx * 0.05}>
                                    <div className="paper-card p-4">
                                        <p className="font-label text-[8px] uppercase tracking-widest text-ink/40 mb-2">
                                            {label}
                                        </p>
                                        <p className="font-body text-sm font-semibold text-ink">
                                            {value}
                                        </p>
                                    </div>
                                </FadeUp>
                            ))}
                            <a
                                href={personal.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-ink w-full justify-center mt-6 block text-center"
                            >
                                RESUME <ExternalLink size={14} />
                            </a>
                        </div>
                    </FadeUp>

                    {/* Right: Bio */}
                    <FadeUp delay={0.15} className="lg:col-span-2">
                        <div className="paper-card">
                            <div className="module-header">
                                <span>ABOUT</span>
                                <span className="opacity-40">INTRO</span>
                            </div>
                            <div className="p-8 sm:p-10">
                                <p className="font-body text-sm leading-relaxed text-ink/75 mb-6">
                                    {personal.about}
                                </p>
                                <div className="border-t border-ink/10 pt-6">
                                    <p className="font-label text-[9px] uppercase tracking-widest text-ink/40 mb-3">
                                        KEY FOCUS AREAS
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {['AI/ML', 'Full-Stack Dev', 'Problem Solving', 'Continuous Learning'].map((tag) => (
                                            <span key={tag} className="px-3 py-1 border border-ink/20 text-ink/60 text-[11px] font-label uppercase tracking-widest">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </FadeUp>
                </div>
            </section>

            {/* ══ EXPERIENCE ═════════════════════════════════ */}
            <section className="mb-28" aria-label="Work Experience">
                <FadeUp>
                    <SectionRule label="// [02] PROFESSIONAL HISTORY" title="EXPERIENCE" />
                </FadeUp>

                <div className="space-y-4">
                    {experience.map((exp, i) => (
                        <FadeUp key={exp.id} delay={i * 0.1}>
                            <div className="paper-card overflow-hidden">
                                <div className="grid grid-cols-1 md:grid-cols-4">
                                    {/* Duration */}
                                    <div className="bg-ink text-paper p-6 flex items-center justify-center md:col-span-1">
                                        <span className="font-label text-[9px] uppercase tracking-widest text-paper/70 text-center font-semibold">
                                            {exp.duration.replace(' – ', ' → ')}
                                        </span>
                                    </div>
                                    {/* Content */}
                                    <div className="p-6 md:col-span-3">
                                        <div className="flex items-center justify-between gap-4 mb-2">
                                            <h3 className="font-headline text-lg font-black uppercase tracking-tight">
                                                {exp.title}
                                            </h3>
                                            {exp.current && (
                                                <span className="px-2 py-1 bg-green-500/20 text-green-700 text-[9px] font-label uppercase tracking-widest font-bold">
                                                    CURRENT
                                                </span>
                                            )}
                                        </div>
                                        <p className="font-label text-[9px] uppercase tracking-widest text-ink/50 mb-3">
                                            {exp.company}
                                        </p>
                                        <p className="font-body text-sm leading-relaxed text-ink/65">
                                            {exp.description}
                                        </p>
                                        {exp.certificateUrl && (
                                            <a
                                                href={exp.certificateUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="mt-3 inline-flex items-center gap-2 font-label text-[9px] uppercase tracking-widest text-ink/55 hover:text-ink transition-colors"
                                            >
                                                VIEW_CERTIFICATE <ExternalLink size={11} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </FadeUp>
                    ))}
                </div>
            </section>

            {/* ══ EDUCATION ══════════════════════════════════ */}
            <section className="mb-20" aria-label="Education">
                <FadeUp>
                    <SectionRule label="// [03] EDUCATION" title="ACADEMICS" />
                </FadeUp>

                <div className="space-y-4">
                    {educationList.map((edu, i) => (
                        <FadeUp key={`${edu.institution}-${edu.duration}`} delay={0.1 + i * 0.05}>
                            <div className="paper-card overflow-hidden">
                                <div className="module-header">
                                    <span>ACADEMIC_RECORD</span>
                                    <span className="opacity-40">{i === 0 ? 'CURRENT' : 'PREVIOUS'}</span>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 p-8">
                                    {[
                                        { label: 'DEGREE', value: edu.degree },
                                        { label: 'INSTITUTION', value: edu.institution },
                                        { label: 'DURATION', value: edu.duration },
                                    ].map(({ label, value }) => (
                                        <div key={label}>
                                            <p className="font-label text-[8px] uppercase tracking-widest text-ink/40 mb-2">
                                                {label}
                                            </p>
                                            <p className="font-headline text-base font-bold uppercase text-ink">
                                                {value}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                                {edu.highlights?.length > 0 && (
                                    <div className="border-t border-ink/10 px-8 pb-8">
                                        <p className="font-label text-[8px] uppercase tracking-widest text-ink/40 mt-6 mb-3">
                                            HIGHLIGHTS
                                        </p>
                                        <div className="space-y-2">
                                            {edu.highlights.map((item) => (
                                                <p key={item} className="font-body text-sm leading-relaxed text-ink/65">
                                                    {item}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </FadeUp>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default About;
