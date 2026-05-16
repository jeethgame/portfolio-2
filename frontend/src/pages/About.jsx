import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Calendar, Briefcase, GraduationCap, ChevronRight, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../mock/portfolioData';

const ACCENT = '#FF4D00';

const HudBtn = ({ children, to, href, ghost = false }) => {
    const base = [
        'relative inline-flex items-center gap-2.5 px-7 py-3',
        'font-mono text-[11px] uppercase tracking-[0.15em] font-semibold',
        'transition-all duration-200 cursor-pointer select-none border-2',
        ghost
            ? 'border-white/20 text-white/50 hover:border-white/60 hover:text-white'
            : 'border-white text-white hover:bg-white hover:text-black',
    ].join(' ');
    const corner = (
        <span className="absolute pointer-events-none" style={{ top: '-3px', left: '-3px', width: '10px', height: '10px', borderTop: `2px solid ${ACCENT}`, borderLeft: `2px solid ${ACCENT}` }} />
    );
    if (to) return <Link to={to} className={base}>{corner}{children}</Link>;
    if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={base}>{corner}{children}</a>;
    return null;
};

const About = () => {
    const { personal, education, experience, certifications, projects } = portfolioData;

    const philosophyCards = [
        { num: '01', slug: 'PHILOSOPHY', title: 'ARCHITECTURAL PRECISION', body: 'Every model, every line of code is engineered with intent. I construct digital environments that prioritize performance, scalability, and user sovereignty.' },
        { num: '02', slug: 'EXECUTION', title: 'ZERO_BLOAT PROTOCOL', body: 'Precision engineering — every component is audited for purpose. Efficiency is the only metric that matters in real-world AI systems.' },
        { num: '03', slug: 'VISION', title: 'FUTURE_READY', body: 'Leveraging next-generation frameworks to build applications that feel like they belong in 2030. The intelligent internet, built today.' },
    ];

    return (
        <div className="text-white pt-16">

            {/* ════════════════════════════════════════════════
                ROOT_ACCESS — Manifesto
            ════════════════════════════════════════════════ */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <div className="flex items-baseline gap-4 mb-2">
                        <span className="font-mono text-xl font-bold" style={{ color: ACCENT }}>● {'>'}</span>
                        <h1 className="font-heading font-black text-4xl sm:text-5xl uppercase tracking-tight">
                            ROOT_ACCESS
                        </h1>
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 ml-9">
                        // IDENTITY_MANIFEST
                    </p>
                </motion.div>

                <div className="grid grid-cols-12 gap-10 items-start">
                    {/* Left: big manifesto */}
                    <motion.div
                        className="col-span-12 lg:col-span-5"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <h2 className="font-heading text-3xl sm:text-4xl font-black leading-tight mb-8">
                            BUILDING INTELLIGENT<br />SYSTEMS THAT{' '}
                            <em className="not-italic" style={{ color: ACCENT }}>DEFY GRAVITY.</em>
                        </h2>

                        <div
                            className="p-6 space-y-4"
                            style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(8,8,8,0.5)' }}
                        >
                            <div className="flex items-center gap-3 text-white/50">
                                <MapPin size={14} style={{ color: ACCENT }} />
                                <span className="font-mono text-xs uppercase tracking-wider">{personal.location}</span>
                            </div>
                            <div className="flex items-center gap-3 text-white/50">
                                <Calendar size={14} style={{ color: ACCENT }} />
                                <span className="font-mono text-xs uppercase tracking-wider">B.Tech AI · 2024–2028</span>
                            </div>
                        </div>

                        <p className="font-mono text-xs text-white/35 leading-relaxed mt-8">
                            {personal.about}
                        </p>

                        {/* Quick Stats Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
                            {[
                                { label: 'CERTIFICATIONS', val: certifications.length + '+', color: '#00FFFF' },
                                { label: 'MODULES', val: projects.length + '+', color: '#FF4D00' },
                                { label: 'XP_UNITS', val: '01+', color: '#00FF94' },
                                { label: 'SINCE', val: '2024', color: '#FFFF00' },
                            ].map(stat => (
                                <div key={stat.label} className="p-4 bg-white/5 border border-white/10">
                                    <div className="font-heading font-black text-xl mb-1" style={{ color: stat.color }}>{stat.val}</div>
                                    <div className="font-mono text-[8px] text-white/30 uppercase tracking-widest">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 flex flex-wrap gap-4">
                            <HudBtn href={personal.resumeUrl}>
                                DOWNLOAD_RESUME <ArrowRight size={12} />
                            </HudBtn>
                            <HudBtn to="/contact" ghost>SEND_MESSAGE</HudBtn>
                        </div>
                    </motion.div>

                    {/* Right: philosophy grid */}
                    <div className="col-span-12 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {philosophyCards.map((card, i) => (
                            <motion.div
                                key={card.num}
                                className="relative p-7 group"
                                style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(8,8,8,0.5)' }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                            >
                                <span
                                    className="absolute pointer-events-none"
                                    style={{ top: '-1px', left: '-1px', width: '14px', height: '14px', borderTop: `2px solid ${ACCENT}`, borderLeft: `2px solid ${ACCENT}` }}
                                />
                                <p className="font-mono text-[9px] tracking-widest mb-3" style={{ color: ACCENT }}>
                                    {card.num} // {card.slug}
                                </p>
                                <h3
                                    className="font-heading font-bold text-lg mb-3"
                                    style={{
                                        background: 'radial-gradient(circle, #ffffff 40%, transparent 45%)',
                                        backgroundSize: '4px 4px',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                    }}
                                >
                                    {card.title}
                                </h3>
                                <p className="font-mono text-xs text-white/38 leading-relaxed">{card.body}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════════
                TIMELINE — Experience & Education
            ════════════════════════════════════════════════ */}
            <section
                className="max-w-7xl mx-auto px-5 sm:px-8 py-24"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
            >
                <div className="flex items-baseline gap-4 mb-14">
                    <span className="font-mono text-xl font-bold" style={{ color: ACCENT }}>● {'>'}</span>
                    <h2 className="font-heading font-black text-4xl sm:text-5xl uppercase tracking-tight">
                        SYSTEM_LOGS
                    </h2>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 -mt-10 mb-14 ml-9">
                    // PROFESSIONAL_AND_ACADEMIC_JOURNEY
                </p>

                <div className="space-y-6 max-w-4xl">
                    {experience.map((exp) => (
                        <motion.div
                            key={exp.id}
                            className="relative p-8 group hover:border-white/20 transition-colors duration-300"
                            style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(8,8,8,0.5)' }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <span
                                className="absolute pointer-events-none"
                                style={{ top: '-1px', left: '-1px', width: '14px', height: '14px', borderTop: `2px solid ${ACCENT}`, borderLeft: `2px solid ${ACCENT}` }}
                            />
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
                                <div className="flex items-center gap-3">
                                    <Briefcase size={16} style={{ color: ACCENT }} />
                                    <h3 className="font-heading font-bold text-xl text-white">{exp.title}</h3>
                                    {exp.current && (
                                        <span className="font-mono text-[9px] px-2 py-0.5 bg-[#FF4D00]/10 border border-[#FF4D00]/30 text-[#FF4D00]">
                                            ACTIVE
                                        </span>
                                    )}
                                </div>
                                <span className="font-mono text-[10px] text-white/30 uppercase">{exp.duration}</span>
                            </div>
                            <p className="font-mono text-xs text-white/50 mb-2 uppercase tracking-wider">{exp.company}</p>
                            <p className="font-mono text-xs text-white/38 leading-relaxed">{exp.description}</p>
                        </motion.div>
                    ))}

                    {/* Education */}
                    <motion.div
                        className="relative p-8 group hover:border-white/20 transition-colors duration-300"
                        style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(8,8,8,0.5)' }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <span
                            className="absolute pointer-events-none"
                            style={{ top: '-1px', left: '-1px', width: '14px', height: '14px', borderTop: `2px solid ${ACCENT}`, borderLeft: `2px solid ${ACCENT}` }}
                        />
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
                            <div className="flex items-center gap-3">
                                <GraduationCap size={16} style={{ color: ACCENT }} />
                                <h3 className="font-heading font-bold text-xl text-white">{education.degree}</h3>
                            </div>
                            <span className="font-mono text-[10px] text-white/30 uppercase">{education.duration}</span>
                        </div>
                        <p className="font-mono text-xs text-white/50 mb-2 uppercase tracking-wider">{education.institution}</p>
                        <p className="font-mono text-xs text-white/38 leading-relaxed">
                            Focusing on AI/ML fundamentals, Data Structures, Cloud Computing, and full-stack software engineering.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ════════════════════════════════════════════════
                TESTIMONIALS & COLLABORATION
            ════════════════════════════════════════════════ */}
            <section
                className="max-w-7xl mx-auto px-5 sm:px-8 py-24"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
            >
                <div className="flex items-baseline gap-4 mb-14">
                    <span className="font-mono text-xl font-bold" style={{ color: ACCENT }}>● {'>'}</span>
                    <h2 className="font-heading font-black text-4xl sm:text-5xl uppercase tracking-tight">
                        ENDORSEMENTS
                    </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    <motion.div
                        className="relative p-8 group"
                        style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(8,8,8,0.5)' }}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Quote className="text-white/10 absolute top-6 right-8" size={48} />
                        <span
                            className="absolute pointer-events-none"
                            style={{ top: '-1px', left: '-1px', width: '14px', height: '14px', borderTop: `2px solid ${ACCENT}`, borderLeft: `2px solid ${ACCENT}` }}
                        />
                        <div className="flex items-center gap-1 mb-4">
                            {[...Array(5)].map((_, i) => <span key={i} className="text-[#FF4D00] text-xs">★</span>)}
                        </div>
                        <p className="font-mono text-xs text-white/50 italic leading-relaxed mb-6">
                            "Prajeeth's dedication to AI and machine learning is truly inspiring. His analytical thinking 
                            and problem-solving skills make him a valuable team member on any project."
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-mono text-[10px] text-white/40">
                                FC
                            </div>
                            <div>
                                <p className="font-mono text-[10px] font-bold text-white uppercase tracking-wider">Future Colleague</p>
                                <p className="font-mono text-[8px] text-white/20 uppercase">Lead Engineer @ System_Alpha</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="relative p-8 flex flex-col justify-center items-center text-center"
                        style={{ border: '1px dashed rgba(255,255,255,0.15)', background: 'rgba(255,77,0,0.02)' }}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="font-heading font-bold text-xl text-white mb-4 uppercase tracking-tight">HAVE_WE_WORKED_TOGETHER?</h3>
                        <p className="font-mono text-[10px] text-white/30 max-w-xs mb-8 uppercase tracking-widest">
                            // I'M ALWAYS LOOKING TO CONNECT WITH FORWARD-THINKING ENGINEERS AND COLLABORATORS.
                        </p>
                        <HudBtn to="/contact" ghost>SEND_FEEDBACK</HudBtn>
                    </motion.div>
                </div>

                <h3 className="font-heading font-black text-2xl sm:text-3xl uppercase text-white mb-10">
                    CORE_INTERESTS
                </h3>
                <div className="flex flex-wrap gap-3">
                    {['Artificial Intelligence', 'Machine Learning', 'Computer Vision', 'Open Source', 'Competitive Programming', 'Cloud Computing', 'Deep Learning', 'Data Science'].map((tag, i) => (
                        <motion.span
                            key={tag}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            className="font-mono text-[10px] uppercase tracking-widest text-white/60 px-4 py-2 hover:text-white hover:border-white/40 transition-all duration-200"
                            style={{ border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,77,0,0.04)' }}
                        >
                            <ChevronRight size={10} className="inline-block mr-1 mb-0.5" style={{ color: ACCENT }} />
                            {tag}
                        </motion.span>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default About;
