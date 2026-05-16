import React, { useState } from 'react';
import { Search, Github, ExternalLink, Target, Lightbulb, TrendingUp } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import { ScrambleText } from '../components/Shared/ScrambleText';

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
        <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-12">
            <section className="mb-12">
                <SectionHeader title="THE_PORTFOLIO" label="[PROJECTS]" />
                
                <div className="flex soft-card p-1.5 bg-white max-w-md">
                    <div className="bg-accent text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        <Search size={18} />
                    </div>
                    <input
                        type="text"
                        placeholder="SEARCH..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-1 px-4 bg-transparent font-mono text-sm font-bold focus:outline-none placeholder:opacity-20"
                    />
                </div>
            </section>

            <section className="space-y-8 pb-20">
                {filtered.map((project, idx) => (
                    <div key={project.id} className="soft-card grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-white hover:translate-x-1 transition-transform">
                        {/* ID Badge - Slimmer */}
                        <div className="lg:col-span-1 bg-foreground text-background p-3 flex lg:flex-col items-center justify-center font-heading text-xl font-black">
                            {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                        </div>

                        {/* Content - Compact */}
                        <div className="lg:col-span-11 p-6 sm:p-8">
                            <div className="flex flex-wrap items-center gap-2.5 mb-4">
                                <div className="corner-tag bg-accent border-2 border-foreground shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] text-white text-[9px]">
                                    {project.status.toUpperCase()}
                                </div>
                                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
                                    <ScrambleText text={project.title.toUpperCase()} duration={600} />
                                </h3>
                            </div>

                            <p className="font-mono text-[11px] leading-relaxed opacity-70 mb-6 max-w-2xl">
                                {project.description}
                            </p>

                            {/* Problem/Solution Grid - Very Compact */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 border-y border-foreground/5 py-6">
                                {[
                                    { icon: Target, label: 'PROBLEM', text: project.problem, color: '#EF4444' },
                                    { icon: Lightbulb, label: 'SOLUTION', text: project.solution, color: '#22C55E' },
                                    { icon: TrendingUp, label: 'OUTCOME', text: project.impact, color: '#3B82F6' },
                                ].map((item) => (
                                    <div key={item.label}>
                                        <div className="flex items-center gap-2 font-heading font-black text-sm mb-2" style={{ color: item.color }}>
                                            <item.icon size={12} />
                                            {item.label}
                                        </div>
                                        <p className="font-mono text-[10px] opacity-60 leading-tight">{item.text}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-wrap justify-between items-center gap-6">
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map(tag => (
                                        <span key={tag} className="soft-card px-2.5 py-1 rounded-full font-mono text-[8px] font-black bg-white shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]">
                                            #{tag.toUpperCase()}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-4">
                                    <a href={project.links?.github} target="_blank" rel="noopener noreferrer" className="font-heading font-black text-[11px] flex items-center gap-1.5 hover:text-accent transition-colors underline underline-offset-4 decoration-2">
                                        GITHUB
                                    </a>
                                    <a href={project.links?.demo} target="_blank" rel="noopener noreferrer" className="soft-btn text-[9px] py-1.5 px-3">
                                        LIVE_DEMO
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default Projects;
