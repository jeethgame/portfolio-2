import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    ExternalLink,
    Github,
    Lightbulb,
    Search,
    Target,
    TrendingUp,
    ZoomIn,
    ZoomOut,
} from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import BrowserMockup from '../components/UI/BrowserMockup';
import ProjectStructurePopover from '../components/UI/ProjectStructurePopover';
import TextBorderAnimation from '../components/UI/TextBorderAnimation';
import { BorderBeam } from '../components/UI/BorderBeam';

const statusMap = {
    'coming-soon': { label: 'COMING_SOON', bg: '#111111', text: '#FDFBF7' },
    'to-be-lived': { label: 'TO_BE_LIVED', bg: '#00FF41', text: '#111111' },
    live: { label: 'LIVE', bg: '#00FF41', text: '#111111' },
};

const projectStructures = {
    1: [
        { name: 'ai-chatbot-assistant', type: 'folder', depth: 0 },
        { name: 'backend', type: 'folder', depth: 1 },
        { name: 'nlp_pipeline.py', type: 'file', depth: 2 },
        { name: 'api.py', type: 'file', depth: 2 },
        { name: 'frontend', type: 'folder', depth: 1 },
        { name: 'ChatConsole.jsx', type: 'file', depth: 2 },
        { name: 'conversation-store.js', type: 'file', depth: 2 },
    ],
    2: [
        { name: 'ml-stock-predictor', type: 'folder', depth: 0 },
        { name: 'notebooks', type: 'folder', depth: 1 },
        { name: 'feature_engineering.ipynb', type: 'file', depth: 2 },
        { name: 'models', type: 'folder', depth: 1 },
        { name: 'lstm_forecaster.py', type: 'file', depth: 2 },
        { name: 'app.py', type: 'file', depth: 1 },
    ],
    3: [
        { name: 'computer-vision-app', type: 'folder', depth: 0 },
        { name: 'detectors', type: 'folder', depth: 1 },
        { name: 'yolo_safety.py', type: 'file', depth: 2 },
        { name: 'streams', type: 'folder', depth: 1 },
        { name: 'camera_worker.py', type: 'file', depth: 2 },
        { name: 'alerts', type: 'folder', depth: 1 },
        { name: 'notifier.py', type: 'file', depth: 2 },
    ],
    4: [
        { name: 'data-analytics-dashboard', type: 'folder', depth: 0 },
        { name: 'warehouse', type: 'folder', depth: 1 },
        { name: 'queries.sql', type: 'file', depth: 2 },
        { name: 'dashboard', type: 'folder', depth: 1 },
        { name: 'charts.py', type: 'file', depth: 2 },
        { name: 'pages', type: 'folder', depth: 2 },
        { name: 'overview.py', type: 'file', depth: 3 },
    ],
};

const visualPalette = ['#00FF41', '#0A66C2', '#FFA116', '#A855F7'];

const makeProjectVisual = (project, idx) => {
    const color = visualPalette[idx % visualPalette.length];
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="720" height="460" viewBox="0 0 720 460">
            <rect width="720" height="460" fill="#111111"/>
            <rect x="34" y="34" width="652" height="392" fill="#FDFBF7" stroke="${color}" stroke-width="6"/>
            <rect x="70" y="78" width="170" height="24" fill="${color}"/>
            <rect x="70" y="128" width="420" height="14" fill="#111111" opacity="0.86"/>
            <rect x="70" y="158" width="360" height="14" fill="#111111" opacity="0.58"/>
            <rect x="70" y="188" width="300" height="14" fill="#111111" opacity="0.36"/>
            <g fill="none" stroke="#111111" stroke-width="4" opacity="0.82">
                <path d="M90 330 C 180 250, 260 380, 350 300 S 520 255, 630 330"/>
                <path d="M90 360 C 210 300, 290 400, 410 330 S 555 300, 630 362"/>
            </g>
            <circle cx="560" cy="150" r="58" fill="${color}" opacity="0.9"/>
            <circle cx="560" cy="150" r="28" fill="#111111"/>
            <text x="70" y="265" font-family="Arial, sans-serif" font-size="34" font-weight="900" fill="#111111">${project.title}</text>
        </svg>
    `;

    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

const SectionRule = ({ label, title, aside }) => (
    <div className="mb-10">
        <p className="font-label text-[10px] uppercase tracking-[0.2em] text-ink/40 mb-3">{label}</p>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-5 flex-1">
                <h2 className="shrink-0">
                    <TextBorderAnimation
                        text={title}
                        className="text-3xl sm:text-5xl font-black"
                    />
                </h2>
                <div className="flex-1 h-[2px] bg-ink" />
            </div>
            {aside}
        </div>
    </div>
);

const StatTile = ({ label, value }) => (
    <div className="border border-ink/15 bg-paper-dark p-4">
        <p className="font-label text-[9px] uppercase tracking-widest text-ink/35 mb-2">{label}</p>
        <p className="font-headline text-2xl font-black uppercase text-ink">{value}</p>
    </div>
);

const ActionLinks = ({ project, compact = false }) => (
    <div className={`flex flex-wrap items-center ${compact ? 'gap-3' : 'gap-5'}`}>
        <a
            href={project.links?.github || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-label text-[10px] uppercase tracking-widest text-ink/55 hover:text-ink transition-colors"
            id={`project-github-${project.id}`}
        >
            <Github size={13} /> SOURCE
        </a>
        {project.links?.demo && project.links.demo !== '#' ? (
            <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={compact ? 'btn-ink py-2 px-4' : 'btn-ink py-2 px-5'}
                id={`project-demo-${project.id}`}
            >
                LIVE DEMO <ExternalLink size={12} />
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

const CaseStudyPanel = ({ project }) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
            { Icon: Target, label: 'PROBLEM', text: project.problem },
            { Icon: Lightbulb, label: 'SOLUTION', text: project.solution },
            { Icon: TrendingUp, label: 'OUTCOME', text: project.impact },
        ].map(({ Icon, label, text }) => (
            <div key={label} className="border border-ink/10 bg-paper-dark p-5">
                <div className="flex items-center gap-2 mb-3">
                    <Icon size={13} className="text-ink" />
                    <span className="font-label text-[10px] uppercase tracking-widest text-ink/50 font-bold">
                        {label}
                    </span>
                </div>
                <p className="font-body text-[11px] leading-relaxed text-ink/65">{text}</p>
            </div>
        ))}
    </div>
);

const FeaturedProject = ({ project, visual, index = 0 }) => {
    const [zoom, setZoom] = useState(70);
    const status = statusMap[project.status] || statusMap['coming-soon'];
    const sampleLabel = `WORK_SAMPLE_${String(index + 1).padStart(2, '0')}`;
    const hasLiveDemo = project.links?.demo && project.links.demo !== '#';

    return (
        <section className="mb-14">
            <div className={`project-showcase-card project-showcase-card-${index} paper-card relative overflow-hidden`}>
                <BorderBeam
                    size={260}
                    duration={12}
                    borderWidth={3}
                    colorFrom={visualPalette[index % visualPalette.length]}
                    colorTo="transparent"
                />
                <div className="module-header">
                    <span>{index === 0 ? 'FEATURED_CASE_STUDY' : sampleLabel}</span>
                    <span className="opacity-40">{index === 0 ? 'PRIMARY_BUILD' : 'SAMPLE_FORMAT'}</span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8">
                    <div className="lg:col-span-7">
                        <div className="mb-4 flex items-center justify-between bg-paper-dark border border-ink/20 p-3 rounded">
                            <span className="font-label text-[10px] uppercase tracking-widest text-ink/50 font-bold">Zoom Level: <span style={{ color: '#00FF41' }}>{zoom}%</span></span>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setZoom(Math.max(50, zoom - 10))}
                                    className="py-2 px-3 border border-ink/40 bg-paper hover:bg-ink hover:text-paper transition-all flex items-center gap-2 font-label text-[9px] uppercase tracking-widest"
                                    title="Zoom Out"
                                >
                                    <ZoomOut size={14} /> OUT
                                </button>
                                <button
                                    onClick={() => setZoom(Math.min(150, zoom + 10))}
                                    className="py-2 px-3 border border-ink/40 bg-paper hover:bg-ink hover:text-paper transition-all flex items-center gap-2 font-label text-[9px] uppercase tracking-widest"
                                    title="Zoom In"
                                >
                                    <ZoomIn size={14} /> IN
                                </button>
                            </div>
                        </div>
                        <BrowserMockup
                            title={project.title}
                            url={hasLiveDemo ? new URL(project.links.demo).hostname : `portfolio.local/${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                            height="430px"
                            className="rounded-md"
                        >
                            {hasLiveDemo ? (
                                <iframe
                                    src={project.links.demo}
                                    title={project.title}
                                    className="w-full h-full border-0"
                                    style={{ 
                                        display: 'block',
                                        transform: `scale(${zoom / 100})`,
                                        transformOrigin: 'top left',
                                        width: `${(100 / (zoom / 100))}%`,
                                        height: `${(100 / (zoom / 100))}%`
                                    }}
                                />
                            ) : (
                                <div className="h-full flex flex-col">
                                    <div className="border-2 border-ink bg-paper-dark p-5 mb-4">
                                        <p className="font-label text-[9px] uppercase tracking-widest text-ink/40 mb-2">
                                            PRODUCT_PREVIEW
                                        </p>
                                        <h3 className="font-headline text-3xl font-black uppercase tracking-tight leading-none mb-3">
                                            {project.title}
                                        </h3>
                                        <p className="font-body text-xs leading-relaxed text-ink/60 max-w-xl">
                                            {project.description}
                                        </p>
                                    </div>
                                    <img
                                        src={visual}
                                        alt={`${project.title} interface preview`}
                                        className="min-h-0 flex-1 w-full object-cover border-2 border-ink"
                                    />
                                </div>
                            )}
                        </BrowserMockup>
                    </div>

                    <div className="lg:col-span-5 flex flex-col">
                        <div className="flex items-start justify-between gap-4 mb-5">
                            <div>
                                <p className="font-label text-[10px] uppercase tracking-[0.2em] text-ink/40 mb-3">
                                    // SELECTED_WORK
                                </p>
                                <h1 className="font-headline text-4xl sm:text-5xl font-black uppercase tracking-tight text-ink leading-none">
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

                        <p className="font-body text-sm leading-relaxed text-ink/65 mb-6">
                            {project.description}
                        </p>

                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <div className="border border-ink/10 bg-paper-dark p-4">
                                <p className="font-label text-[8px] uppercase tracking-widest text-ink/40 mb-2">Problem</p>
                                <p className="font-body text-[11px] leading-snug text-ink/65">{project.problem}</p>
                            </div>
                            <div className="border border-ink/10 bg-paper-dark p-4">
                                <p className="font-label text-[8px] uppercase tracking-widest text-ink/40 mb-2">Impact</p>
                                <p className="font-body text-[11px] leading-snug text-ink/65">{project.impact}</p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-6">
                            {project.tech.slice(0, 6).map(tech => (
                                <span key={tech} className="text-[10px] border border-ink/20 px-2 py-1 font-label uppercase tracking-widest text-ink/60">{tech}</span>
                            ))}
                            {project.tech.length > 6 && (
                                <span className="text-[10px] border border-ink/20 px-2 py-1 font-label uppercase tracking-widest text-ink/40">+{project.tech.length - 6}</span>
                            )}
                        </div>

                        <div className="pt-5 border-t border-ink/10 flex items-center gap-4">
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
    const [searchTerm, setSearchTerm] = useState('');

    const visuals = useMemo(
        () => projects.reduce((acc, project, idx) => {
            acc[project.id] = makeProjectVisual(project, idx);
            return acc;
        }, {}),
        [projects]
    );

    const filtered = projects.filter(project =>
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.tech.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const showcaseProjects = (filtered.length > 0 ? filtered : projects).slice(0, 2);
    const uniqueTechCount = new Set(projects.flatMap(project => project.tech)).size;

    return (
        <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-20 pb-20" role="main">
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
                        <div className="grid grid-cols-3 gap-3 w-full sm:w-auto">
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
                className="mb-12"
            >
                <div className="max-w-xl">
                    <div
                        className="flex items-center gap-3 border-2 border-ink bg-paper p-3"
                        style={{ boxShadow: 'var(--shadow-sm)' }}
                    >
                        <Search size={16} className="text-ink/40 shrink-0" />
                        <input
                            type="text"
                            id="project-search"
                            placeholder="SEARCH_PROJECTS..."
                            value={searchTerm}
                            onChange={event => setSearchTerm(event.target.value)}
                            className="flex-1 font-body text-xs font-bold focus:outline-none placeholder:text-ink/25 bg-transparent uppercase tracking-wider"
                            aria-label="Search projects"
                        />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="font-label text-[9px] uppercase text-ink/40 hover:text-ink"
                            >
                                CLEAR
                            </button>
                        )}
                    </div>
                    <p className="font-label text-[9px] uppercase tracking-widest text-ink/30 mt-3">
                        {filtered.length} RECORDS_FOUND / SHOWING {showcaseProjects.length}
                    </p>
                </div>
            </motion.section>

            <AnimatePresence mode="wait">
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
                    <motion.div
                        key={searchTerm || 'all-projects'}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                    >
                        {showcaseProjects.map((project, idx) => (
                            <FeaturedProject
                                key={project.id}
                                project={project}
                                visual={visuals[project.id]}
                                index={idx}
                            />
                        ))}

                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Projects;
