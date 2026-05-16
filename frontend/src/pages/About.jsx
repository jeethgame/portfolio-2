import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Calendar, Briefcase, GraduationCap, ChevronRight, Quote, Cpu, Award, Binary } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../mock/portfolioData';
import { ScrambleText } from '../components/Shared/ScrambleText';

const SoftBtn = ({ children, to, href, ghost = false }) => {
    const base = `soft-btn ${ghost ? 'soft-btn-ghost' : ''}`;
    if (to) return <Link to={to} className={base}>{children}</Link>;
    if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={base}>{children}</a>;
    return null;
};

const SectionHeader = ({ title, label }) => (
    <div className="mb-10">
        <h2 className="font-heading font-black text-2xl sm:text-4xl text-foreground">
            <ScrambleText text={title} />
        </h2>
        {label && (
            <p className="font-mono text-[10px] uppercase font-bold mt-1 text-accent">
                {label}
            </p>
        )}
    </div>
);

const About = () => {
    const { personal, education, experience, certifications, projects } = portfolioData;

    return (
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16">
            {/* ── MANIFESTO ────────────────────────────────── */}
            <section className="mb-24">
                <SectionHeader title="THE_PERSONA" label="[ABOUT_ME]" />
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-5">
                        <div className="soft-card p-1.5 mb-8 overflow-hidden">
                            <img 
                                src="https://i.pravatar.cc/600?u=prajeeth" 
                                alt="Prajeeth"
                                className="w-full h-[320px] object-cover rounded-[16px]"
                            />
                        </div>
                        <h3 className="font-heading text-3xl sm:text-4xl font-black leading-[1.1] mb-6">
                            ENGINEERING <span className="text-accent">INTELLIGENCE.</span>
                        </h3>
                        <div className="flex flex-col gap-3 mb-8">
                            <div className="soft-card p-4 flex items-center gap-3 bg-white/50">
                                <div className="w-8 h-8 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center text-accent">
                                    <MapPin size={16} />
                                </div>
                                <span className="font-mono text-xs font-bold">{personal.location}</span>
                            </div>
                            <div className="soft-card p-4 flex items-center gap-3 bg-white/50">
                                <div className="w-8 h-8 rounded-full bg-blue-500/10 border-2 border-blue-500 flex items-center justify-center text-blue-500">
                                    <GraduationCap size={16} />
                                </div>
                                <span className="font-mono text-xs font-bold">B.Tech AI · 2028</span>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <SoftBtn href={personal.resumeUrl}>
                                RESUME <ArrowRight size={16} />
                            </SoftBtn>
                        </div>
                    </div>

                    <div className="lg:col-span-7 space-y-8">
                        <div className="soft-card p-8 bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                            <p className="font-mono text-xs leading-relaxed opacity-80">
                                {personal.about}
                            </p>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { title: 'PRECISION', body: 'Code is the infrastructure of the future. I build with structural integrity.', color: '#EF4444' },
                                { title: 'IMPACT', body: 'Innovation is worthless if it does not solve real problems. Focus on outcomes.', color: '#22C55E' },
                            ].map((card) => (
                                <div key={card.title} className="soft-card p-6 group hover:bg-foreground hover:text-white transition-all">
                                    <h4 className="font-heading font-black text-xl mb-3" style={{ color: card.color }}>{card.title}</h4>
                                    <p className="font-mono text-[11px] opacity-60 leading-relaxed group-hover:opacity-100">{card.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── STATS ────────────────────────────────────── */}
            <section className="mb-24 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'NODES', val: projects.length, icon: Cpu },
                    { label: 'VERIFIED', val: certifications.length, icon: Award },
                    { label: 'UNITS', val: '01+', icon: Briefcase },
                    { label: 'STATUS', val: 'ACTIVE', icon: Binary },
                ].map(stat => (
                    <div key={stat.label} className="soft-card p-6 text-center flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-accent/5 border-2 border-accent/20 flex items-center justify-center mb-3">
                            <stat.icon size={18} className="text-accent" />
                        </div>
                        <div className="font-heading font-black text-3xl mb-1">{stat.val}</div>
                        <div className="font-mono text-[9px] font-black uppercase tracking-widest opacity-40">{stat.label}</div>
                    </div>
                ))}
            </section>

            {/* ── TIMELINE ─────────────────────────────────── */}
            <section className="mb-24">
                <SectionHeader title="EXPERIENCE_LOG" label="[HISTORY]" />
                <div className="space-y-6">
                    {experience.map((exp) => (
                        <div key={exp.id} className="soft-card p-8 flex flex-col md:flex-row gap-8 items-start hover:border-accent group">
                            <div className="font-mono text-sm font-black bg-foreground text-background px-4 py-1.5 rounded-xl group-hover:bg-accent group-hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all">
                                {exp.duration}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-heading text-2xl font-black uppercase mb-1">{exp.title}</h3>
                                <p className="font-mono text-xs font-bold text-accent mb-4 uppercase">{exp.company}</p>
                                <p className="font-mono text-xs opacity-60 leading-relaxed">{exp.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── TESTIMONIAL ──────────────────────────────── */}
            <section className="mb-24">
                <SectionHeader title="ENDORSEMENTS" label="[REVIEWS]" />
                <div className="soft-card p-10 bg-accent text-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                    <Quote size={48} className="opacity-20 mb-8" />
                    <p className="font-heading text-xl sm:text-3xl font-black uppercase leading-[1.1] mb-10">
                        "Prajeeth's dedication to AI and machine learning is truly inspiring. His analytical thinking and problem-solving skills make him a valuable team member."
                    </p>
                    <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-[16px] border-2 border-white flex items-center justify-center font-heading text-lg font-black bg-white/10">
                            FC
                        </div>
                        <div>
                            <p className="font-heading text-lg font-black uppercase">Future Colleague</p>
                            <p className="font-mono text-xs opacity-60 uppercase">Lead Engineer @ System_Alpha</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
