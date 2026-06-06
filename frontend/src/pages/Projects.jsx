import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
    ExternalLink,
    Github,
} from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import { Safari } from '../components/eldoraui/safari-browser';
import TextBorderAnimation from '../components/UI/TextBorderAnimation';
import NoPreviewTV from '../components/shared/NoPreviewTV';

const statusMap = {
    active: { label: 'ACTIVE', bg: '#00FF41', text: '#111111' },
    'coming-soon': { label: 'COMING-SOON', bg: '#111111', text: '#FDFBF7' },
    'to-be-lived': { label: 'TO-BE-LIVED', bg: '#111111', text: '#FDFBF7' },
    live: { label: 'LIVE', bg: '#00FF41', text: '#111111' },
};

const SectionRule = ({ label, title, aside }) => (
    <div className="mb-8">
        <p className="font-label text-[9px] uppercase tracking-[0.2em] text-ink/40 mb-2">{label}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-4 flex-1">
                <h2 className="shrink-0">
                    <TextBorderAnimation
                        text={title}
                        className="text-2xl sm:text-4xl font-black"
                    />
                </h2>
                <div className="flex-1 h-[2px] bg-ink" />
            </div>
            {aside}
        </div>
    </div>
);

const StatTile = ({ label, value }) => (
    <div className="border border-ink/15 bg-paper-dark p-3">
        <p className="font-label text-[8px] uppercase tracking-widest text-ink/35 mb-1.5">{label}</p>
        <p className="font-headline text-xl font-black uppercase text-ink">{value}</p>
    </div>
);

const ActionLinks = ({ project, compact = false }) => (
    <div className={`flex flex-wrap items-center ${compact ? 'gap-3' : 'gap-5'}`}>
        <a
            href={project.links?.github || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="project-source-btn inline-flex items-center gap-2 font-label text-[10px] uppercase tracking-widest"
            id={`project-github-${project.id}`}
        >
            <Github size={13} /> SOURCE
        </a>
        {project.links?.demo && project.links.demo !== '#' ? (
            <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="project-live-glitch"
                id={`project-demo-${project.id}`}
            >
                <span className="text">// Live Demo</span>
                <span className="text-decoration"> _</span>
                <span className="decoration">↗</span>
            </a>
        ) : (
            <button
                disabled
                className={`${compact ? 'py-2 px-4' : 'py-2 px-5'} border border-ink/25 text-ink/40 font-label text-[10px] uppercase tracking-widest cursor-not-allowed`}
            >
                DEMO <ExternalLink size={12} />
            </button>
        )}
    </div>
);

const FeaturedProject = ({ project, visual, hasPreview, index = 0 }) => {
    const status = statusMap[project.status] || statusMap['coming-soon'];
    const hasLiveDemo = project.links?.demo && project.links.demo !== '#';
    const browserUrl = hasLiveDemo
        ? new URL(project.links.demo).hostname
        : `portfolio.local/${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

    return (
        <section className="mb-10">
            <div className={`project-showcase-card project-showcase-card-${index} paper-card overflow-hidden`}>
                <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="project-browser-pane lg:order-2 lg:col-span-7 p-5 sm:p-6 lg:p-0">
                        {hasPreview ? (
                            <div className="relative w-full h-full min-h-[360px] sm:min-h-[430px] overflow-hidden rounded-md">
                                <Safari
                                    url={browserUrl}
                                    src={visual}
                                    contentPreserveAspectRatio={project.id === 3 ? 'xMidYMin meet' : 'xMidYMin slice'}
                                    className="block h-full w-full"
                                />
                            </div>
                        ) : (
                            <div className="project-no-preview-shell rounded-md">
                                <NoPreviewTV />
                            </div>
                        )}
                    </div>

                    <div className="project-content-pane lg:order-1 lg:col-span-5 flex flex-col p-5 sm:p-6">
                        <div className="flex items-start justify-between gap-3 mb-4">
                            <div>
                                <p className="font-label text-[9px] uppercase tracking-[0.2em] text-ink/40 mb-2">
                                    // SELECTED_WORK
                                </p>
                                <h1 className="font-headline text-3xl sm:text-4xl font-black uppercase tracking-tight text-ink leading-none">
                                    {project.title}
                                </h1>
                            </div>
                            <span
                                className="shrink-0 font-label text-[9px] uppercase tracking-widest px-2 py-1"
                                style={{ background: status.bg, color: status.text }}
                            >
                                {status.label}
                            </span>
                        </div>

                        <p className="font-body text-xs leading-relaxed text-ink/65 mb-5">
                            {project.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                            <div className="border border-ink/10 bg-paper-dark p-3">
                                <p className="font-label text-[8px] uppercase tracking-widest text-ink/40 mb-1.5">Problem</p>
                                <p className="font-body text-[10px] leading-snug text-ink/65">{project.problem}</p>
                            </div>
                            <div className="border border-ink/10 bg-paper-dark p-3">
                                <p className="font-label text-[8px] uppercase tracking-widest text-ink/40 mb-1.5">Impact</p>
                                <p className="font-body text-[10px] leading-snug text-ink/65">{project.impact}</p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-5">
                            {project.tech.slice(0, 6).map(tech => (
                                <span key={tech} className="text-[9px] border border-ink/20 px-2 py-1 font-label uppercase tracking-widest text-ink/60">{tech}</span>
                            ))}
                            {project.tech.length > 6 && (
                                <span className="text-[9px] border border-ink/20 px-2 py-1 font-label uppercase tracking-widest text-ink/40">+{project.tech.length - 6}</span>
                            )}
                        </div>

                        <div className="pt-4 border-t border-ink/10 flex items-center gap-4">
                            <ActionLinks project={project} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Projects = () => {
    const { projects } = portfolioData;

    const visuals = useMemo(
        () => projects.reduce((acc, project) => {
            acc[project.id] = project.preview || '';
            return acc;
        }, {}),
        [projects]
    );

    const showcaseProjects = projects.slice(0, 4);
    const uniqueTechCount = new Set(projects.flatMap(project => project.tech)).size;

    return (
        <div className="mx-auto w-full max-w-[1500px] px-5 pt-16 pb-16 sm:px-8 lg:px-12 2xl:px-8" role="main">
            <title>Projects - Prajeeth H</title>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <SectionRule
                    label="// [03] BUILD_REGISTRY"
                    title="PROJECTS"
                    aside={
                            <div className="grid grid-cols-3 gap-2.5 w-full sm:w-auto">
                            <StatTile label="Builds" value={projects.length} />
                            <StatTile label="Stacks" value={uniqueTechCount} />
                            <StatTile label="Live" value={projects.filter(p => p.status === 'live').length} />
                        </div>
                    }
                />
            </motion.div>

            <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mb-9"
            >
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                    {showcaseProjects.map((project, idx) => (
                        <div key={project.id} className={`project-title-borders project-title-borders-${idx}`}>
                            <button type="button" className="project-title-button">
                                {project.title}
                            </button>
                        </div>
                    ))}
                </div>
                <p className="font-label text-[9px] uppercase tracking-widest text-ink/30 mt-3">
                    SHOWING {showcaseProjects.length} PROJECTS
                </p>
            </motion.section>

            <motion.div
                key="all-projects"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
            >
                {showcaseProjects.map((project, idx) => (
                    <FeaturedProject
                        key={project.id}
                        project={project}
                        visual={visuals[project.id]}
                        hasPreview={Boolean(project.preview)}
                        index={idx}
                    />
                ))}

            </motion.div>
        </div>
    );
};

export default Projects;
