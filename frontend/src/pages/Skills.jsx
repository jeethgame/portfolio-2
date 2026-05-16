import React from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Layout, Award, ExternalLink, ChevronRight, Binary, Cpu, Database } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';

const ACCENT = '#FF4D00';

const HudCard = ({ children, title, icon: Icon, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="relative p-8 group transition-all duration-300 hover:border-white/20"
        style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(8,8,8,0.5)' }}
    >
        <span
            className="absolute pointer-events-none"
            style={{ top: '-1px', left: '-1px', width: '14px', height: '14px', borderTop: `2px solid ${ACCENT}`, borderLeft: `2px solid ${ACCENT}` }}
        />
        <div className="flex items-center gap-3 mb-6">
            <Icon size={18} style={{ color: ACCENT }} />
            <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wider">{title}</h3>
        </div>
        {children}
    </motion.div>
);

const Skills = () => {
    const { skills, certifications } = portfolioData;

    const categories = [
        {
            title: "ENGINEERING_LANGS",
            icon: Binary,
            items: skills.technical.filter(s => ['Python', 'C++', 'Java', 'SQL'].includes(s.name)),
        },
        {
            title: "NEURAL_NETWORKS_AI",
            icon: Cpu,
            items: skills.technical.filter(s => ['Cloud Computing', 'AI/ML'].includes(s.name) || s.name === 'Cloud Computing'),
        },
        {
            title: "SYSTEM_TOOLS",
            icon: Database,
            items: skills.tools,
        }
    ];

    return (
        <div className="text-white pt-16 pb-24">
            {/* ── Header ─────────────────────────────────────── */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                    <div className="flex items-baseline gap-4 mb-2">
                        <span className="font-mono text-xl font-bold" style={{ color: ACCENT }}>● {'>'}</span>
                        <h1 className="font-heading font-black text-4xl sm:text-5xl uppercase tracking-tight">
                            TECHNICAL_STACK
                        </h1>
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 ml-9 mb-12">
                        // CAPABILITY_INDEX
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {categories.map((cat, i) => (
                        <HudCard key={cat.title} title={cat.title} icon={cat.icon} delay={i * 0.1}>
                            <div className="space-y-4">
                                {cat.items.map((skill) => (
                                    <div key={skill.name} className="group/item">
                                        <div className="flex justify-between items-center mb-1.5">
                                            <span className="font-mono text-[10px] text-white/60 uppercase tracking-widest group-hover/item:text-white transition-colors">
                                                {skill.name}
                                            </span>
                                            {skill.level && (
                                                <span className="font-mono text-[9px] text-white/20">{skill.level}%</span>
                                            )}
                                        </div>
                                        {skill.level && (
                                            <div className="h-[1px] w-full bg-white/5 relative overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${skill.level}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, delay: i * 0.1 + 0.5 }}
                                                    className="absolute top-0 left-0 h-full"
                                                    style={{ background: ACCENT }}
                                                />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </HudCard>
                    ))}
                </div>
            </section>

            {/* ── Certifications ────────────────────────────── */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-baseline gap-4 mb-14">
                    <span className="font-mono text-xl font-bold" style={{ color: ACCENT }}>● {'>'}</span>
                    <h2 className="font-heading font-black text-4xl sm:text-5xl uppercase tracking-tight">
                        VALIDATED_LOGS
                    </h2>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 -mt-10 mb-14 ml-9">
                    // PROFESSIONAL_CERTIFICATIONS
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {certifications.map((cert, i) => (
                        <motion.div
                            key={cert.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.05 }}
                            className="relative p-6 group transition-all duration-300 hover:border-white/20 flex flex-col justify-between"
                            style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(8,8,8,0.5)' }}
                        >
                            <span
                                className="absolute pointer-events-none"
                                style={{ top: '-1px', left: '-1px', width: '12px', height: '12px', borderTop: `1px solid ${ACCENT}`, borderLeft: `1px solid ${ACCENT}` }}
                            />
                            <div>
                                <div className="flex justify-between items-start mb-6">
                                    <span className="text-2xl opacity-60 group-hover:opacity-100 transition-opacity">{cert.icon}</span>
                                    <span className="font-mono text-[9px] text-white/20 uppercase tracking-widest">{cert.date}</span>
                                </div>
                                <h3 className="font-heading font-bold text-white mb-2 leading-tight uppercase tracking-wide group-hover:text-[#FF4D00] transition-colors">
                                    {cert.title}
                                </h3>
                                <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest mb-8">{cert.issuer}</p>
                            </div>
                            
                            <a
                                href={cert.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-[9px] font-bold text-white/30 hover:text-white flex items-center gap-2 transition-colors mt-auto"
                            >
                                [ VERIFY_CREDENTIAL ] <ExternalLink size={10} />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Skills;