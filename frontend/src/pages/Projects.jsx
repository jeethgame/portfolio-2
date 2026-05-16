import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Github, ExternalLink, ArrowRight, Target, Lightbulb, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../mock/portfolioData';

const ACCENT = '#FF4D00';

const statusConfig = {
    'coming-soon': { label: 'COMING_SOON', bg: 'rgba(255,77,0,0.08)', color: ACCENT, border: 'rgba(255,77,0,0.3)' },
    'to-be-lived': { label: 'IN_PROGRESS', bg: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)', border: 'rgba(255,255,255,0.15)' },
    live: { label: 'LIVE', bg: 'rgba(0,255,148,0.08)', color: '#00FF94', border: 'rgba(0,255,148,0.3)' },
};

const langMap = {
    'Python': 'PYTHON', 'TensorFlow': 'TF', 'NLP': 'NLP', 'FastAPI': 'FASTAPI',
    'Scikit-learn': 'SKLEARN', 'Pandas': 'PANDAS', 'Streamlit': 'STREAMLIT',
    'OpenCV': 'CV2', 'YOLO': 'YOLO', 'PyTorch': 'TORCH', 'Plotly': 'PLOTLY',
    'PostgreSQL': 'PGSQL',
};

const metricLabels = ['COMPLETION_LEVEL', 'STABILITY_INDEX', 'EFFICIENCY_SCORE', 'ENCRYPTION_STR'];
const metricValues = [72, 55, 68, 88];

const Projects = () => {
    const { projects } = portfolioData;
    const [searchTerm, setSearchTerm] = useState('');

    const filtered = projects.filter(
        (p) =>
            p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.tech.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="text-white pt-16">

            {/* ── Header ─────────────────────────────────────── */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                    <div className="flex items-baseline gap-4 mb-2">
                        <span className="font-mono text-xl font-bold" style={{ color: ACCENT }}>● 🔒</span>
                        <h1 className="font-heading font-black text-4xl sm:text-5xl uppercase tracking-tight">
                            DEPLOYED_MODULES
                        </h1>
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 ml-9 mb-12">
                        // ACTIVE_PROJECTS
                    </p>
                </motion.div>

                {/* HUD Search bar */}
                <div
                    className="relative max-w-xl"
                    style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(8,8,8,0.5)' }}
                >
                    <span
                        className="absolute pointer-events-none"
                        style={{ top: '-1px', left: '-1px', width: '12px', height: '12px', borderTop: `2px solid ${ACCENT}`, borderLeft: `2px solid ${ACCENT}` }}
                    />
                    <Search
                        size={14}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                    />
                    <input
                        type="text"
                        placeholder="SEARCH_MODULES..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-transparent font-mono text-xs uppercase tracking-widest text-white placeholder-white/20 focus:outline-none"
                    />
                </div>
            </section>

            {/* ── Project cards ──────────────────────────────── */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24 space-y-8">
                {filtered.map((project, idx) => {
                    const status = statusConfig[project.status] || statusConfig['coming-soon'];
                    const lang = project.tech.slice(0, 2).map((t) => langMap[t] || t).join(' / ');
                    const metric = metricLabels[idx % metricLabels.length];
                    const value = metricValues[idx % metricValues.length];

                    return (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.08 }}
                            className="relative group transition-all duration-300 hover:border-white/20"
                            style={{
                                border: '1px solid rgba(255,255,255,0.1)',
                                background: 'rgba(8,8,8,0.55)',
                            }}
                        >
                            {/* Orange bracket */}
                            <span
                                className="absolute pointer-events-none"
                                style={{ top: '-1px', left: '-1px', width: '16px', height: '16px', borderTop: `2px solid ${ACCENT}`, borderLeft: `2px solid ${ACCENT}` }}
                            />
                            {/* Access key badge */}
                            <span
                                className="absolute top-4 right-4 font-mono text-[9px] text-white/20 group-hover:text-white/50 transition-colors"
                            >
                                [MODULE_ACCESS_KEY: 0x{(project.id * 0xFD91).toString(16).toUpperCase().padStart(4, '0')}]
                            </span>

                            <div className="grid grid-cols-12 p-8 gap-8 items-start">
                                {/* Project thumbnail */}
                                <div className="col-span-12 lg:col-span-3">
                                    <div
                                        className="aspect-video flex items-center justify-center text-5xl"
                                        style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,77,0,0.04)' }}
                                    >
                                        <span style={{ filter: 'grayscale(1) opacity(0.6)' }}>🚀</span>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="col-span-12 lg:col-span-9 space-y-6">
                                    {/* Title row */}
                                    <div className="flex flex-wrap items-center gap-3">
                                        <span
                                            className="font-mono text-[9px] px-2 py-0.5 font-bold"
                                            style={{ background: `${status.bg}`, border: `1px solid ${status.border}`, color: status.color }}
                                        >
                                            {status.label}
                                        </span>
                                        <span className="font-mono text-[9px] bg-white text-black px-2 py-0.5 font-bold">
                                            MOD_0{project.id}
                                        </span>
                                        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                                            {project.title}
                                        </h2>
                                        <span className="font-mono text-[9px] text-white/30 ml-auto">{lang}</span>
                                    </div>

                                    <p className="font-mono text-xs text-white/45 leading-relaxed max-w-2xl">
                                        {project.description}
                                    </p>

                                    {/* PSI grid */}
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                        {[
                                            { Icon: Target, label: 'PROBLEM', text: project.problem, color: ACCENT },
                                            { Icon: Lightbulb, label: 'SOLUTION', text: project.solution, color: 'rgba(255,255,255,0.8)' },
                                            { Icon: TrendingUp, label: 'OUTCOME', text: project.impact, color: '#00FF94' },
                                        ].map(({ Icon, label, text, color }) => (
                                            <div key={label}>
                                                <div className="flex items-center gap-2 font-mono text-[9px] font-bold mb-2" style={{ color }}>
                                                    <Icon size={12} /> {label}
                                                </div>
                                                <p className="font-mono text-[10px] text-white/35 leading-relaxed">{text}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Tech tags */}
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tag) => (
                                            <span
                                                key={tag}
                                                className="font-mono text-[9px] uppercase tracking-wider text-white/40 px-3 py-1"
                                                style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Progress + CTA */}
                                    <div className="flex items-center gap-8 flex-wrap pt-2">
                                        <div className="flex-1 min-w-[180px]">
                                            <div className="flex justify-between font-mono text-[9px] text-white/30 mb-2">
                                                <span>{metric}</span>
                                                <span>{value}%</span>
                                            </div>
                                            <div className="h-[2px] w-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                                                <motion.div
                                                    className="h-full"
                                                    style={{ background: ACCENT, boxShadow: `0 0 8px rgba(255,77,0,0.5)` }}
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${value}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1.2, ease: 'easeOut' }}
                                                />
                                            </div>
                                        </div>

                                        <div className="flex gap-4">
                                            <button
                                                onClick={() => window.open(project.links?.github, '_blank')}
                                                className="font-mono text-[10px] font-bold flex items-center gap-2 text-white/50 hover:text-white transition-colors"
                                            >
                                                <Github size={14} /> VIEW_CODE ↗
                                            </button>
                                            <button
                                                onClick={() => window.open(project.links?.demo, '_blank')}
                                                className="font-mono text-[10px] font-bold flex items-center gap-2 transition-colors"
                                                style={{ color: ACCENT }}
                                            >
                                                <ExternalLink size={14} /> LIVE_DEMO ↗
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}

                {filtered.length === 0 && (
                    <div className="text-center py-20">
                        <p className="font-mono text-xs text-white/20 uppercase tracking-widest">
                            // NO_MODULES_MATCH_QUERY — REFINE_SEARCH_PARAMETERS
                        </p>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Projects;
