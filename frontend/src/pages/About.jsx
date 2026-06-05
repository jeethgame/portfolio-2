import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Briefcase, ExternalLink } from 'lucide-react';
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

const MetricCard = ({ label, value }) => (
    <div className="paper-card p-4">
        <p className="font-label text-[8px] uppercase tracking-widest text-ink/40 mb-2">{label}</p>
        <p className="font-headline text-xl font-black uppercase tracking-tight text-ink">{value}</p>
    </div>
);

const About = () => {
    const { personal, education, experience, certifications, projects } = portfolioData;
    const educationList = Array.isArray(education) ? education : [education];
    const latestEducation = educationList[0];

    return (
        <div className="mx-auto w-full max-w-[1500px] px-5 pt-20 pb-20 sm:px-8 lg:px-12 2xl:px-8" role="main">
            <title>About · Prajeeth H</title>

            <section className="mb-28" aria-label="About Me">
                <FadeUp>
                    <SectionRule label="// [01] ABOUT" title="WHO I AM" />
                </FadeUp>

                <FadeUp delay={0.08} className="mb-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <MetricCard label="Experience Roles" value={experience.length} />
                        <MetricCard label="Education Records" value={educationList.length} />
                        <MetricCard label="Certifications" value={certifications.length} />
                        <MetricCard label="Projects Built" value={projects.length} />
                    </div>
                </FadeUp>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <FadeUp delay={0.12} className="lg:col-span-4">
                        <div className="paper-card overflow-hidden">
                            <div className="module-header">
                                <span>PROFILE_SNAPSHOT</span>
                                <span className="opacity-40">LIVE</span>
                            </div>
                            <div className="p-6 space-y-4">
                                {[
                                    { icon: MapPin, label: 'LOCATION', value: personal.location },
                                    { icon: GraduationCap, label: 'EDUCATION', value: latestEducation.degree },
                                    { icon: Briefcase, label: 'CURRENT ROLE', value: personal.title },
                                ].map(({ icon: Icon, label, value }) => (
                                    <div key={label} className="border border-ink/10 p-4 bg-paper-dark">
                                        <p className="font-label text-[8px] uppercase tracking-widest text-ink/35 mb-2">{label}</p>
                                        <div className="flex items-start gap-2">
                                            <Icon size={14} className="text-ink/45 mt-0.5 shrink-0" />
                                            <p className="font-body text-sm font-semibold text-ink leading-snug">{value}</p>
                                        </div>
                                    </div>
                                ))}
                                <a
                                    href={personal.resumeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-ink w-full justify-center block text-center mt-5"
                                >
                                    RESUME <ExternalLink size={14} />
                                </a>
                            </div>
                        </div>
                    </FadeUp>

                    <FadeUp delay={0.16} className="lg:col-span-8">
                        <div className="paper-card overflow-hidden">
                            <div className="module-header">
                                <span>ABOUT</span>
                                <span className="opacity-40">INTRO</span>
                            </div>
                            <div className="p-8 sm:p-10">
                                <p className="font-body text-sm leading-relaxed text-ink/75 mb-8">
                                    {personal.about}
                                </p>
                                <div className="border-t border-ink/10 pt-6">
                                    <p className="font-label text-[9px] uppercase tracking-widest text-ink/40 mb-3">
                                        KEY FOCUS AREAS
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {['AI/ML', 'Agentic Systems', 'Full-Stack Dev', 'Problem Solving', 'Continuous Learning'].map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-3 py-1 border border-ink/20 text-ink/65 text-[10px] font-label uppercase tracking-widest bg-paper-dark"
                                            >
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

            <section className="mb-28" aria-label="Work Experience">
                <FadeUp>
                    <SectionRule label="// [02] PROFESSIONAL HISTORY" title="EXPERIENCE" />
                </FadeUp>

                <div className="relative pl-6 sm:pl-10 space-y-8">
                    {/* Vertical timeline line */}
                    <div className="absolute left-[11px] sm:left-[19px] top-4 bottom-4 w-0.5 border-l-2 border-dashed border-ink/20 pointer-events-none" />

                    {experience.map((exp, i) => (
                        <FadeUp key={exp.id} delay={i * 0.08} className="relative group">
                            {/* Timeline indicator node */}
                            <div className="absolute left-[-20px] sm:left-[-28px] top-6 w-3.5 h-3.5 bg-paper border-2 border-ink rotate-45 z-10 transition-all duration-300 group-hover:scale-125 group-hover:bg-ink group-hover:border-ink" />

                            <div className="paper-card overflow-hidden">
                                <div className="module-header">
                                    <span>{`ROLE_RECORD_${String(i + 1).padStart(2, '0')}`}</span>
                                    <span className="opacity-40">{exp.current ? 'CURRENT' : 'ARCHIVE'}</span>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-4">
                                    <div className={`bg-ink text-paper flex items-center justify-center md:col-span-1 ${exp.badgeImage ? 'overflow-hidden min-h-[160px] md:min-h-[200px]' : 'p-6'}`}>
                                        {exp.badgeImage ? (
                                            <div className="w-full h-full bg-white flex items-center justify-center p-2">
                                                <img
                                                    src={exp.badgeImage}
                                                    alt={`${exp.title} badge`}
                                                    className={`w-full h-full object-contain transition-transform duration-300 ${
                                                        exp.title.includes('Google Student Ambassador')
                                                            ? 'scale-[0.9] group-hover:scale-[0.95] group-hover:-rotate-3'
                                                            : 'group-hover:scale-105 group-hover:-rotate-3'
                                                    }`}
                                                />
                                            </div>
                                        ) : (
                                            <span className="font-label text-[9px] uppercase tracking-widest text-paper/70 text-center font-semibold">
                                                {exp.duration}
                                            </span>
                                        )}
                                    </div>
                                    <div className="p-6 md:col-span-3">
                                        <div className="flex items-start justify-between gap-4 mb-2">
                                            <div>
                                                <h3 className="font-headline text-lg font-black uppercase tracking-tight">
                                                    {exp.title}
                                                </h3>
                                                <p className="font-label text-[9px] uppercase tracking-widest text-ink/50 mt-2">
                                                    {exp.company}
                                                </p>
                                                <p className="font-label text-[9px] uppercase tracking-widest text-ink/35 mt-1">
                                                    {exp.duration}
                                                </p>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                {exp.current && (
                                                    <span className="px-2 py-1 bg-green-500/20 text-green-700 text-[9px] font-label uppercase tracking-widest font-bold">
                                                        CURRENT
                                                    </span>
                                                )}
                                            </div>
                                        </div>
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

            <section className="mb-20" aria-label="Education">
                <FadeUp>
                    <SectionRule label="// [03] EDUCATION" title="ACADEMICS" />
                </FadeUp>

                <div className="space-y-4">
                    {educationList.map((edu, i) => (
                        <FadeUp key={`${edu.institution}-${edu.duration}`} delay={0.08 + i * 0.05}>
                            <div className="paper-card overflow-hidden">
                                <div className="module-header">
                                    <span>ACADEMIC_RECORD</span>
                                    <span className="opacity-40">{i === 0 ? 'CURRENT' : 'PREVIOUS'}</span>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 p-8">
                                    {[
                                        { label: 'PROGRAM', value: edu.degree },
                                        { label: 'INSTITUTION', value: edu.institution },
                                        { label: 'DURATION', value: edu.duration },
                                    ].map(({ label, value }) => (
                                        <div key={label}>
                                            <p className="font-label text-[8px] uppercase tracking-widest text-ink/40 mb-2">
                                                {label}
                                            </p>
                                            <p className="font-headline text-base font-bold uppercase text-ink leading-tight">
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
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
