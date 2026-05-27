import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Github, ExternalLink, Target, Lightbulb, TrendingUp, ChevronDown } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';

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

const ProjectCard = ({ project, idx }) => {
    const [expanded, setExpanded] = useState(false);

    const statusColor = {
        'coming-soon':  { bg: '#111111', text: '#FDFBF7' },
        'to-be-lived':  { bg: '#00FF41', text: '#111111' },
        'live':         { bg: '#00FF41', text: '#111111' },
    };
    const sc = statusColor[project.status] || statusColor['coming-soon'];

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="paper-card overflow-hidden"
            id={`project-card-${project.id}`}
        >
            {/* ── Header strip */}
            <div className="module-header flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <span className="font-label text-[10px] tracking-widest opacity-40">
                        {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{project.title.toUpperCase()}</span>
                </div>
                <span
                    className="font-label text-[9px] uppercase tracking-widest px-2 py-0.5"
                    style={{ background: sc.bg, color: sc.text }}
                >
                    {project.status.replace('-', '_').toUpperCase()}
                </span>
            </div>

            {/* ── Main content */}
            <div className="p-8">
                <p className="font-body text-xs leading-relaxed text-ink/60 mb-7">
                    {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-7">
                    {project.tech.map(t => (
                        <span key={t} className="skill-pill">
                            {t}
                        </span>
                    ))}
                </div>

                {/* Expand toggle */}
                <button
                    onClick={() => setExpanded(v => !v)}
                    className="w-full flex items-center justify-between py-3 border-t border-ink/10 font-label text-[10px] uppercase tracking-widest text-ink/50 hover:text-ink transition-colors"
                    id={`project-expand-${project.id}`}
                    aria-expanded={expanded}
                >
                    <span>DEEP_DIVE</span>
                    <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.25 }}>
                        <ChevronDown size={14} />
                    </motion.span>
                </button>

                <AnimatePresence initial={false}>
                    {expanded && (
                        <motion.div
                            key="details"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                        >
                            <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                {[
                                    { Icon: Target,     label: 'PROBLEM',  text: project.problem, id: `p-${project.id}` },
                                    { Icon: Lightbulb,  label: 'SOLUTION', text: project.solution, id: `s-${project.id}` },
                                    { Icon: TrendingUp, label: 'OUTCOME',  text: project.impact,   id: `o-${project.id}` },
                                ].map(({ Icon, label, text, id }) => (
                                    <div
                                        key={label}
                                        id={id}
                                        className="bg-paper-dark p-5 border border-ink/10"
                                    >
                                        <div className="flex items-center gap-2 mb-3">
                                            <Icon size={12} className="text-ink" />
                                            <span className="font-label text-[10px] uppercase tracking-widest text-ink/50 font-bold">
                                                {label}
                                            </span>
                                        </div>
                                        <p className="font-body text-[11px] leading-relaxed text-ink/60">
                                            {text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Action row */}
                <div className="flex items-center gap-5 pt-4 border-t border-ink/10">
                    <a
                        href={project.links?.github || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-label text-[10px] uppercase tracking-widest text-ink/50 hover:text-ink transition-colors"
                        id={`project-github-${project.id}`}
                    >
                        <Github size={13} /> GITHUB
                    </a>
                    <a
                        href={project.links?.demo || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ink py-2 px-5"
                        id={`project-demo-${project.id}`}
                    >
                        LIVE_DEMO <ExternalLink size={12} />
                    </a>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const { projects } = portfolioData;
    const [searchTerm, setSearchTerm] = useState('');

    const filtered = projects.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.tech.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="max-w-5xl mx-auto px-6 sm:px-10 pt-20 pb-20" role="main">
            <title>Projects · Prajeeth H</title>

            {/* ── Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <SectionRule label="// [03] BUILD_REGISTRY" title="PROJECTS" />
            </motion.div>

            {/* ── Search */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="mb-12"
            >
                <div className="flex items-center gap-3 border-2 border-ink bg-white max-w-md p-3"
                    style={{ boxShadow: 'var(--shadow-sm)' }}>
                    <Search size={16} className="text-ink/40 shrink-0" />
                    <input
                        type="text"
                        id="project-search"
                        placeholder="SEARCH_PROJECTS..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="flex-1 font-body text-xs font-bold focus:outline-none placeholder:text-ink/25 bg-transparent uppercase tracking-wider"
                        aria-label="Search projects"
                    />
                    {searchTerm && (
                        <button onClick={() => setSearchTerm('')}
                            className="font-label text-[9px] uppercase text-ink/40 hover:text-ink"
                        >
                            CLEAR
                        </button>
                    )}
                </div>
                <p className="font-label text-[9px] uppercase tracking-widest text-ink/30 mt-3">
                    {filtered.length} RECORDS_FOUND
                </p>
            </motion.div>

            {/* ── Project list */}
            <div className="space-y-6">
                <AnimatePresence>
                    {filtered.length === 0 ? (
                        <motion.div
                            key="no-results"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="paper-card p-16 text-center"
                        >
                            <p className="font-label text-[10px] uppercase tracking-widest text-ink/30">
                                NO_RECORDS_MATCH // {searchTerm}
                            </p>
                        </motion.div>
                    ) : (
                        filtered.map((project, idx) => (
                            <ProjectCard key={project.id} project={project} idx={idx} />
                        ))
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Projects;
