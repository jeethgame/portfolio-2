import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2, Cpu, Eye } from 'lucide-react';
import GlassCard from './GlassCard';

const ProjectFlipCard = ({ project }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const isML = project.tech.some(t => ['Python', 'TensorFlow', 'NLP', 'Computer Vision', 'YOLO'].includes(t));

    return (
        <div
            className="relative h-full w-full perspective-1000"
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
        >
            <motion.div
                className="relative w-full h-full preserve-3d transition-all duration-500"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 150, damping: 18 }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* FRONT SIDE */}
                <div className="absolute inset-0 backface-hidden z-10">
                    <GlassCard className="h-full p-6 flex flex-col justify-between group relative overflow-hidden">
                        {/* Neural Pulse Overlay for ML Projects */}
                        {isML && (
                            <div className="absolute inset-0 pointer-events-none opacity-20">
                                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                                    <motion.path
                                        d="M0,50 Q25,30 50,50 T100,50"
                                        stroke="cyan"
                                        strokeWidth="0.5"
                                        fill="none"
                                        initial={{ pathLength: 0, opacity: 0 }}
                                        animate={{ pathLength: 1, opacity: [0, 1, 0] }}
                                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                    />
                                    <motion.path
                                        d="M0,50 Q25,70 50,50 T100,50"
                                        stroke="purple"
                                        strokeWidth="0.5"
                                        fill="none"
                                        initial={{ pathLength: 0, opacity: 0 }}
                                        animate={{ pathLength: 1, opacity: [0, 1, 0] }}
                                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                                    />
                                </svg>
                            </div>
                        )}

                        <div>
                            <div className="flex justify-between items-start mb-4 relative z-10">
                                <div className="p-2 rounded-lg bg-electric-indigo/10 text-electric-indigo">
                                    {isML ? <Cpu size={24} /> : <Code2 size={24} />}
                                </div>
                                <div className={`px-3 py-1 rounded-full text-xs font-medium border ${project.status === 'coming-soon' || project.status === 'to-be-lived'
                                    ? 'border-yellow-500/30 bg-yellow-500/10 text-yellow-500 animate-pulse'
                                    : 'border-emerald-accent/30 bg-emerald-accent/10 text-emerald-accent'
                                    }`}>
                                    {project.status === 'coming-soon' || project.status === 'to-be-lived' ? 'In Dev' : 'Live'}
                                </div>
                            </div>

                            <h3 className="text-xl font-heading font-semibold mb-2 text-white group-hover:text-electric-indigo transition-colors relative z-10">
                                {project.title}
                            </h3>

                            <p className="text-muted-foreground text-sm mb-6 line-clamp-3 relative z-10">
                                {project.description.replace('Coming Soon - ', '').replace('To be lived - ', '')}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-2 relative z-10">
                            {project.tech.slice(0, 3).map((tech) => (
                                <span
                                    key={tech}
                                    className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/5 text-muted-foreground"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between text-xs text-muted-foreground font-mono uppercase tracking-wider">
                            <span>Hover for Blueprint</span>
                            <Eye size={12} />
                        </div>
                    </GlassCard>
                </div>

                {/* BACK SIDE */}
                <div
                    className="absolute inset-0 backface-hidden rotate-y-180 z-20"
                    style={{ transform: "rotateY(180deg)" }}
                >
                    <GlassCard className="h-full p-6 bg-black/90 border-electric-indigo/30 flex flex-col relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light"></div>

                        {/* "Blueprint" Code Overlay */}
                        <div className="font-mono text-xs text-green-400/80 mb-4 overflow-hidden relative z-10">
                            <div className="opacity-50 select-none">
                                <span>import</span> {isML ? 'tensorflow as tf' : 'React'} <span>from</span> {isML ? "'tensorflow'" : "'react'"};<br />
                                <span>class</span> {project.title.replace(/\s+/g, '')} <span>extends</span> Component {'{'}<br />
                                &nbsp;&nbsp;state = {'{'}<br />
                                &nbsp;&nbsp;&nbsp;&nbsp;status: <span className="text-yellow-400">"{project.status}"</span>,<br />
                                &nbsp;&nbsp;&nbsp;&nbsp;modules: {JSON.stringify(project.tech)}<br />
                                &nbsp;&nbsp;{'}'}<br />
                                <br />
                                &nbsp;&nbsp;<span>render()</span> {'{'}<br />
                                &nbsp;&nbsp;&nbsp;&nbsp;return "High Performance";<br />
                                &nbsp;&nbsp;{'}'}<br />
                                {'}'}
                            </div>
                        </div>

                        <div className="mt-auto flex flex-col gap-2 relative z-10">
                            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 transition-colors text-sm font-medium text-white">
                                <Github size={16} />
                                View Source
                            </button>
                            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-electric-indigo text-white hover:bg-indigo-500 transition-colors text-sm font-medium">
                                <ExternalLink size={16} />
                                Live Demo
                            </button>
                        </div>
                    </GlassCard>
                </div>
            </motion.div>
        </div>
    );
};

export default ProjectFlipCard;
