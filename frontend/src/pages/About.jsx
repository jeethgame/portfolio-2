import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Calendar, Briefcase, GraduationCap, ChevronRight, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../mock/portfolioData';

const ACCENT = '#FF4D00';

const BrutalistBtn = ({ children, to, href, ghost = false }) => {
    const base = `brutalist-btn ${ghost ? 'brutalist-btn-ghost' : ''}`;
    if (to) return <Link to={to} className={base}>{children}</Link>;
    if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={base}>{children}</a>;
    return null;
};

const SectionHeader = ({ title, label }) => (
    <div className="mb-16 border-b-4 border-foreground pb-4">
        <h2 className="brutalist-heading text-5xl sm:text-7xl">
            {title}
        </h2>
        {label && (
            <p className="font-mono text-xs uppercase font-bold mt-2 text-accent">
                {label}
            </p>
        )}
    </div>
);

const About = () => {
    const { personal, education, experience, certifications, projects } = portfolioData;

    return (
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20">
            {/* ── MANIFESTO ────────────────────────────────── */}
            <section className="mb-32">
                <SectionHeader title="THE_BACKGROUND" label="[02_BACKGROUND]" />
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-5">
                        <h3 className="font-heading text-4xl sm:text-5xl font-black leading-[0.9] mb-8">
                            I BUILD SYSTEMS<br />THAT <span className="text-accent">ACTUALLY WORK.</span>
                        </h3>
                        <div className="border-4 border-foreground p-6 mb-8 space-y-4 font-mono text-sm font-bold">
                            <div className="flex items-center gap-3">
                                <MapPin size={18} className="text-accent" />
                                <span>{personal.location}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <GraduationCap size={18} className="text-accent" />
                                <span>B.Tech AI · 2024–2028</span>
                            </div>
                        </div>
                        <p className="font-mono text-sm leading-relaxed opacity-70 mb-10">
                            {personal.about}
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <BrutalistBtn href={personal.resumeUrl}>
                                DOWNLOAD_CV <ArrowRight size={18} />
                            </BrutalistBtn>
                            <BrutalistBtn to="/contact" ghost>MESSAGE_ME</BrutalistBtn>
                        </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {[
                            { title: 'PRECISION', body: 'Code is not just logic; it is the infrastructure of the future. I build with structural integrity.' },
                            { title: 'IMPACT', body: 'Innovation is worthless if it does not solve real problems. My focus is on tangible outcomes.' },
                            { title: 'SCALE', body: 'Building for today, architecting for tomorrow. Every module is built to expand.' },
                            { title: 'SPEED', body: 'Optimized performance is the standard, not an afterthought. Zero-bloat protocol always.' },
                        ].map((card, i) => (
                            <div key={card.title} className="brutalist-card p-8">
                                <h4 className="font-heading font-black text-2xl mb-4 text-accent">{card.title}</h4>
                                <p className="font-mono text-xs opacity-60 leading-relaxed">{card.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── STATS ────────────────────────────────────── */}
            <section className="mb-32 grid grid-cols-2 sm:grid-cols-4 border-4 border-foreground">
                {[
                    { label: 'PROJECTS', val: projects.length, color: '#FF4D00' },
                    { label: 'CERTS', val: certifications.length, color: '#FF4D00' },
                    { label: 'EXPERIENCE', val: '01+', color: '#FF4D00' },
                    { label: 'STATUS', val: 'READY', color: '#FF4D00' },
                ].map(stat => (
                    <div key={stat.label} className="p-8 border-r-4 border-b-4 border-foreground last:border-r-0 text-center">
                        <div className="brutalist-heading text-4xl sm:text-6xl mb-2">{stat.val}</div>
                        <div className="font-mono text-[10px] font-black uppercase tracking-widest opacity-40">{stat.label}</div>
                    </div>
                ))}
            </section>

            {/* ── EXPERIENCE ────────────────────────────────── */}
            <section className="mb-32">
                <SectionHeader title="EXPERIENCE_LOG" label="SYSTEM_HISTORY" />
                <div className="space-y-8">
                    {experience.map((exp) => (
                        <div key={exp.id} className="brutalist-card p-10 flex flex-col md:flex-row gap-8 items-start">
                            <div className="font-mono text-xl font-black bg-accent text-white px-4 py-1">
                                {exp.duration}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-heading text-3xl font-black uppercase mb-2">{exp.title}</h3>
                                <p className="font-mono text-xs font-bold text-accent mb-4 uppercase">{exp.company}</p>
                                <p className="font-mono text-sm opacity-60 leading-relaxed">{exp.description}</p>
                            </div>
                        </div>
                    ))}
                    {/* Education */}
                    <div className="brutalist-card p-10 flex flex-col md:flex-row gap-8 items-start">
                        <div className="font-mono text-xl font-black bg-foreground text-background px-4 py-1">
                            {education.duration}
                        </div>
                        <div className="flex-1">
                            <h3 className="font-heading text-3xl font-black uppercase mb-2">{education.degree}</h3>
                            <p className="font-mono text-xs font-bold opacity-60 mb-4 uppercase">{education.institution}</p>
                            <p className="font-mono text-sm opacity-60 leading-relaxed">Focus on AI, ML, and Advanced Engineering.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── ENDORSEMENTS ─────────────────────────────── */}
            <section className="mb-32">
                <SectionHeader title="ENDORSEMENTS" label="SOCIAL_PROOF" />
                <div className="brutalist-card p-12 bg-accent text-white">
                    <Quote size={64} className="opacity-20 mb-8" />
                    <p className="font-heading text-2xl sm:text-4xl font-black uppercase leading-[1] mb-12">
                        "Prajeeth's dedication to AI and machine learning is truly inspiring. His analytical thinking and problem-solving skills make him a valuable team member."
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 border-4 border-white flex items-center justify-center font-mono text-xl font-black">FC</div>
                        <div>
                            <p className="font-mono text-sm font-black uppercase">Future Colleague</p>
                            <p className="font-mono text-xs opacity-60 uppercase">Lead Engineer @ System_Alpha</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
