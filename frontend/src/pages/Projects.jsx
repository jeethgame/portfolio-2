import React, { useState } from 'react';
import { Search, Github, ExternalLink, Target, Lightbulb, TrendingUp } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import { ScrambleText } from '../components/Shared/ScrambleText';

const SectionHeader = ({ title, label, color = 'text-clr-green' }) => (
    <div className="mb-10">
        <h2 className="font-heading font-black text-2xl sm:text-4xl text-foreground">
            <ScrambleText text={title} />
        </h2>
        {label && (
            <p className={`font-mono text-[10px] uppercase font-bold mt-1 ${color}`}>
                {label}
            </p>
        )}
    </div>
);

const projectColors = [
    { card: 'card-blue', btn: 'btn-blue', accent: 'text-clr-blue', tag: 'bg-clr-blue' },
    { card: 'card-green', btn: 'btn-green', accent: 'text-clr-green', tag: 'bg-clr-green' },
    { card: 'card-purple', btn: 'btn-purple', accent: 'text-clr-purple', tag: 'bg-clr-purple' },
    { card: 'card-amber', btn: 'btn-amber', accent: 'text-clr-amber', tag: 'bg-clr-amber' },
    { card: 'card-red', btn: 'btn-red', accent: 'text-clr-red', tag: 'bg-clr-red' },
];

const Projects = () => {
    const { projects } = portfolioData;
    const [searchTerm, setSearchTerm] = useState('');
    const [hoveredProject, setHoveredProject] = useState(null);

    const filtered = projects.filter(
        (p) =>
            p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.tech.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-12">
            <section className="mb-12">
                <SectionHeader title="THE_PORTFOLIO" label="[PROJECTS]" color="text-clr-blue" />
                
                <div className="flex soft-card p-1.5 bg-white max-w-md card-blue border-2 border-foreground shadow-[3px_3px_0px_0px_#3B82F6]">
                    <div className="bg-clr-blue text-white w-10 h-10 rounded-xl flex items-center justify-center border-2 border-foreground shadow-[2px_2px_0px_0px_#1E40AF]">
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

            <section className="space-y-12 pb-20">
                {filtered.map((project, idx) => {
                    const theme = projectColors[idx % projectColors.length];
                    const isHovered = hoveredProject === project.id;

                    return (
                        <div 
                            key={project.id} 
                            className={`soft-card grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-white hover:translate-x-1 transition-transform border-2 border-foreground ${theme.card}`}
                            onMouseEnter={() => setHoveredProject(project.id)}
                            onMouseLeave={() => setHoveredProject(null)}
                        >
                            {/* ID Badge */}
                            <div className={`lg:col-span-1 text-white p-4 flex lg:flex-col items-center justify-center font-heading text-2xl font-black border-r-2 border-foreground ${theme.tag}`}>
                                {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                            </div>

                            {/* Content */}
                            <div className="lg:col-span-11 p-6 sm:p-10">
                                <div className="flex flex-wrap items-center gap-3 mb-5">
                                    <div className={`corner-tag border-2 border-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-white text-[10px] ${theme.tag}`}>
                                        {project.status.toUpperCase()}
                                    </div>
                                    <h3 className={`font-heading text-3xl sm:text-4xl font-black ${theme.accent}`}>
                                        <ScrambleText text={project.title.toUpperCase()} duration={600} trigger={isHovered} />
                                    </h3>
                                </div>

                                <p className="font-mono text-xs leading-relaxed opacity-80 mb-8 max-w-2xl bg-slate-50 p-4 rounded-xl border border-slate-200">
                                    {project.description}
                                </p>

                                {/* Problem/Solution Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 border-y-2 border-foreground/10 py-8">
                                    {[
                                        { icon: Target, label: 'PROBLEM', text: project.problem, color: 'text-clr-red', bg: 'bg-red-50' },
                                        { icon: Lightbulb, label: 'SOLUTION', text: project.solution, color: 'text-clr-green', bg: 'bg-green-50' },
                                        { icon: TrendingUp, label: 'OUTCOME', text: project.impact, color: 'text-clr-blue', bg: 'bg-blue-50' },
                                    ].map((item) => (
                                        <div key={item.label} className={`${item.bg} p-4 rounded-2xl border-2 border-foreground/5`}>
                                            <div className={`flex items-center gap-2 font-heading font-black text-base mb-2 ${item.color}`}>
                                                <item.icon size={14} />
                                                {item.label}
                                            </div>
                                            <p className="font-mono text-[10px] opacity-70 leading-tight font-bold">{item.text}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-wrap justify-between items-center gap-6">
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map(tag => (
                                            <span key={tag} className={`soft-card px-3 py-1.5 rounded-full font-mono text-[9px] font-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${theme.accent} border-2 border-foreground`}>
                                                #{tag.toUpperCase()}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="flex gap-5">
                                        <a href={project.links?.github} target="_blank" rel="noopener noreferrer" className={`font-heading font-black text-sm flex items-center gap-1.5 transition-colors underline underline-offset-4 decoration-4 ${theme.accent}`}>
                                            GITHUB
                                        </a>
                                        <a href={project.links?.demo} target="_blank" rel="noopener noreferrer" className={`soft-btn text-xs py-2 px-5 border-2 border-foreground ${theme.btn}`}>
                                            LIVE_DEMO
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </section>
        </div>
    );
};

export default Projects;
