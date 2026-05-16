import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Github, ExternalLink, ArrowRight, Target, Lightbulb, TrendingUp } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';

const ACCENT = '#FF4D00';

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
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20">
            {/* ── HEADER ─────────────────────────────────────── */}
            <section className="mb-20">
                <SectionHeader title="THE_PORTFOLIO" label="[03_PORTFOLIO]" />
                
                {/* Search Bar */}
                <div className="flex border-4 border-foreground overflow-hidden group">
                    <div className="bg-foreground text-background p-4 flex items-center justify-center">
                        <Search size={24} />
                    </div>
                    <input
                        type="text"
                        placeholder="SEARCH_BY_TECH_OR_TITLE..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-6 py-4 bg-background font-mono text-xl font-bold focus:outline-none placeholder:opacity-20"
                    />
                </div>
            </section>

            {/* ── PROJECT LIST ──────────────────────────────── */}
            <section className="space-y-12 pb-32">
                {filtered.map((project, idx) => (
                    <div key={project.id} className="brutalist-card grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
                        {/* ID Badge */}
                        <div className="lg:col-span-1 bg-foreground text-background p-6 flex lg:flex-col items-center justify-center border-b-4 lg:border-b-0 lg:border-r-4 border-foreground font-mono text-2xl font-black">
                            {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                        </div>

                        {/* Content */}
                        <div className="lg:col-span-11 p-8 sm:p-12">
                            <div className="flex flex-wrap items-center gap-4 mb-6">
                                <span className="bg-accent text-white px-3 py-1 font-mono text-xs font-black uppercase">
                                    {project.status.replace('-', '_').toUpperCase()}
                                </span>
                                <h3 className="brutalist-heading text-4xl sm:text-5xl">{project.title}</h3>
                            </div>

                            <p className="font-mono text-sm leading-relaxed opacity-70 mb-10 max-w-4xl">
                                {project.description}
                            </p>

                            {/* Problem/Solution Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 border-y-4 border-foreground/10 py-10">
                                <div>
                                    <h4 className="font-mono text-xs font-black text-accent mb-3 uppercase flex items-center gap-2">
                                        <Target size={14} /> PROBLEM
                                    </h4>
                                    <p className="font-mono text-[11px] opacity-60 leading-relaxed">{project.problem}</p>
                                </div>
                                <div>
                                    <h4 className="font-mono text-xs font-black text-foreground mb-3 uppercase flex items-center gap-2">
                                        <Lightbulb size={14} /> SOLUTION
                                    </h4>
                                    <p className="font-mono text-[11px] opacity-60 leading-relaxed">{project.solution}</p>
                                </div>
                                <div>
                                    <h4 className="font-mono text-xs font-black text-[#00FF94] mb-3 uppercase flex items-center gap-2">
                                        <TrendingUp size={14} /> OUTCOME
                                    </h4>
                                    <p className="font-mono text-[11px] opacity-60 leading-relaxed">{project.impact}</p>
                                </div>
                            </div>

                            <div className="flex flex-wrap justify-between items-end gap-8">
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map(tag => (
                                        <span key={tag} className="border-2 border-foreground px-3 py-1 font-mono text-[10px] font-black">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-6">
                                    <a 
                                        href={project.links?.github} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="font-mono text-xs font-black uppercase flex items-center gap-2 border-b-2 border-foreground hover:border-accent transition-colors"
                                    >
                                        <Github size={18} /> CODE
                                    </a>
                                    <a 
                                        href={project.links?.demo} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="font-mono text-xs font-black uppercase flex items-center gap-2 border-b-2 border-accent"
                                        style={{ color: ACCENT }}
                                    >
                                        <ExternalLink size={18} /> LIVE_PREVIEW
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {filtered.length === 0 && (
                    <div className="p-20 border-4 border-dashed border-foreground/20 text-center">
                        <p className="font-mono text-xl font-bold opacity-30 uppercase">NO_RECORDS_FOUND_</p>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Projects;
