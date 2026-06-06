import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, CheckCircle } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import { GlowingCard } from '../components/UI/GlowingCards';
import TextBorderAnimation from '../components/UI/TextBorderAnimation';
import Marquee from '../components/animata/container/marquee';

const FadeUp = ({ children, delay = 0, className = '' }) => (
    <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
    >
        {children}
    </motion.div>
);

const SectionRule = ({ label, title }) => (
    <div className="mb-12">
        <p className="font-label text-[10px] uppercase tracking-[0.2em] text-ink/40 mb-3">{label}</p>
        <div className="flex items-center gap-5">
            <h2 className="shrink-0">
                <TextBorderAnimation
                    text={title}
                    className="text-3xl sm:text-5xl font-black"
                />
            </h2>
            <div className="flex-1 h-[2px] bg-ink" />
        </div>
    </div>
);

const SkillItem = ({ skill }) => {
    const [imgFailed, setImgFailed] = React.useState(false);

    const fallbackEmoji = {
        'TypeScript': '📘',
        'Tailwind CSS': '🎨',
        'Framer Motion': '🎬',
        'Node.js': '🟢',
        'Express': '⚡',
        'Flask': '🌶️',
        'Neo4j': '🕸️',
        'CI/CD': '🔄',
        'OpenCV': '👁️'
    }[skill.name] || '🛠️';

    const hasImgIcon = typeof skill.icon === 'string' && (skill.icon.endsWith('.png') || skill.icon.endsWith('.svg'));

    return (
        <div
            className="group cursor-default"
            id={`skill-${skill.name.replace(/[^a-z0-9]/gi, '-').toLowerCase()}`}
        >
            <div className="flex items-center justify-between py-2 border-b border-ink/8 group-hover:border-ink/25 transition-colors">
                <div className="flex items-center gap-3">
                    {hasImgIcon && !imgFailed ? (
                        <img
                            src={skill.icon}
                            alt={`${skill.name} icon`}
                            className="w-5 h-5 object-contain"
                            onError={() => setImgFailed(true)}
                        />
                    ) : (
                        <span className="text-xl flex items-center justify-center w-5 h-5 leading-none">
                            {hasImgIcon ? fallbackEmoji : skill.icon}
                        </span>
                    )}
                    <span className="font-body text-sm font-semibold text-ink/80 group-hover:text-ink transition-colors">
                        {skill.name}
                    </span>
                </div>
                <span className="font-label text-[9px] text-ink/30 uppercase tracking-widest hidden sm:block">
                    {skill.description}
                </span>
            </div>
        </div>
    );
};

const SkillSection = ({ title, icon, items, moduleId, glowColor, borderColor, accentClass = '' }) => {
    return (
        <GlowingCard
            className={`skill-section-card ${accentClass} overflow-hidden h-full`}
            glowColor={glowColor}
            borderColor={borderColor}
        >
            <div className="module-header">
                <div className="flex items-center gap-3">
                    {typeof icon === 'string' && (icon.endsWith('.png') || icon.endsWith('.svg')) ? (
                        <img src={icon} alt={`${title} icon`} className="w-6 h-6" />
                    ) : (
                        <span>{icon}</span>
                    )}
                    <span>{title}</span>
                </div>
                <span className="opacity-40 font-label text-[9px] uppercase tracking-widest">
                    {moduleId}
                </span>
            </div>

            <div className="p-6 space-y-3">
                {items.map((skill) => (
                    <SkillItem key={skill.name} skill={skill} />
                ))}
            </div>
        </GlowingCard>
    );
};

const CertCard = ({ cert, idx }) => (
    <motion.div
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.4, delay: idx * 0.05 }}
        className="cert-list-card paper-card overflow-hidden flex group hover:bg-ink hover:text-paper transition-all"
        id={`cert-${cert.id}`}
    >
        <div className="w-16 shrink-0 bg-paper-dark group-hover:bg-ink/80 flex items-center justify-center border-r border-ink/10 group-hover:border-paper/10 transition-all">
            {cert.logo ? (
                <div className="flex h-full w-full items-center justify-center overflow-hidden bg-white">
                    <img
                        src={cert.logo}
                        alt={`${cert.issuer} logo`}
                        className={`h-full w-full object-contain ${
                            cert.issuer.includes('Oracle')
                                ? 'scale-[0.72] p-1.5'
                                : cert.issuer.includes('Coursera')
                                    ? 'scale-[0.78] p-1'
                                    : ''
                        }`}
                    />
                </div>
            ) : (
                <span className="text-xl">{cert.icon}</span>
            )}
        </div>
        <div className="p-5 flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-1">
                <h3 className="font-headline text-sm font-bold uppercase tracking-tight leading-snug">
                    {cert.title}
                </h3>
                <CheckCircle size={13} className="shrink-0 mt-0.5 text-ink/30 group-hover:text-paper/50" style={{ color: '#00FF41' }} />
            </div>
            <p className="font-label text-[9px] uppercase tracking-widest text-ink/40 group-hover:text-paper/40 mb-3">
                {cert.issuer} // {cert.date}
            </p>
            <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[9px] uppercase tracking-widest text-ink/50 group-hover:text-paper/60 flex items-center gap-1 hover:gap-2 transition-all"
                onClick={e => e.stopPropagation()}
            >
                VERIFY <ExternalLink size={10} />
            </a>
        </div>
    </motion.div>
);

const CertificateMarquee = ({ certifications }) => (
    <FadeUp delay={0.1}>
        <div className="cert-marquee-card mb-12 overflow-hidden">
            <Marquee
                repeat={2}
                pauseOnHover
                applyMask={false}
                className="h-[11rem] sm:h-[18rem] lg:h-[24rem] bg-transparent p-0 [--duration:42s] [--gap:24px] sm:[--gap:36px]"
            >
                {certifications.map((cert) => (
                    <div
                        key={cert.id}
                        className="cert-preview-slide flex h-full max-w-[86vw] shrink-0 items-center justify-center overflow-hidden bg-transparent"
                    >
                        <img
                            src={`/certs/previews/cert-${String(cert.id).padStart(2, '0')}.png`}
                            alt={`${cert.title} certificate`}
                            className="h-full max-w-full select-none object-contain"
                            onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = '/certs/previews/cert-01.png';
                            }}
                            draggable="false"
                        />
                    </div>
                ))}
            </Marquee>
        </div>
    </FadeUp>
);

const Skills = () => {
    const { skills, certifications } = portfolioData;

    const skillSections = [
        {
            order: 1,
            title: 'LANGUAGES',
            icon: '🔌',
            moduleId: '0xL1',
            glowColor: 'rgba(0, 255, 65, 0.16)',
            borderColor: '#00FF41',
            accentClass: 'skill-accent-red',
            items: skills.languages,
        },
        {
            order: 2,
            title: 'FRONTEND',
            icon: '⚛️',
            moduleId: '0xF2',
            glowColor: 'rgba(10, 102, 194, 0.14)',
            borderColor: '#2563EB',
            accentClass: 'skill-accent-blue',
            items: skills.frontend,
        },
        {
            order: 3,
            title: 'BACKEND & APIs',
            icon: '🚂',
            moduleId: '0xB3',
            glowColor: 'rgba(255, 161, 22, 0.16)',
            borderColor: '#FFA116',
            accentClass: 'skill-accent-green',
            items: skills.backend,
        },
        {
            order: 4,
            title: 'DATABASES',
            icon: '🗄️',
            moduleId: '0xD4',
            glowColor: 'rgba(168, 85, 247, 0.13)',
            borderColor: '#A855F7',
            accentClass: 'skill-accent-yellow',
            items: skills.databases,
        },
        {
            order: 5,
            title: 'DEVOPS & TOOLS',
            icon: '⚙️',
            moduleId: '0xO5',
            glowColor: 'rgba(17, 17, 17, 0.10)',
            borderColor: '#111111',
            accentClass: 'skill-accent-red',
            items: skills.devops,
        },
        {
            order: 6,
            title: 'AI & ML',
            icon: '🧠',
            moduleId: '0xA6',
            glowColor: 'rgba(236, 72, 153, 0.13)',
            borderColor: '#EC4899',
            accentClass: 'skill-accent-blue',
            items: skills.aiml,
        },
    ].sort((a, b) => (b.items.length - a.items.length) || (a.order - b.order));

    return (
        <div className="mx-auto w-full max-w-[1500px] px-5 pt-20 pb-20 sm:px-8 lg:px-12 2xl:px-8" role="main">
            <title>Skills · Prajeeth H</title>

            <FadeUp>
                <SectionRule label="// [04] EXPERTISE_MAP" title="SKILLS" />
            </FadeUp>

            <section className="mb-28" aria-label="Technical Skills">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillSections.map((section, i) => (
                        <FadeUp key={section.title} delay={i * 0.08}>
                            <SkillSection {...section} />
                        </FadeUp>
                    ))}
                </div>
            </section>

            <section aria-label="Certifications">
                <FadeUp>
                    <SectionRule label="// [05] VERIFIED_CREDENTIALS" title="CERTS" />
                </FadeUp>

                <CertificateMarquee certifications={certifications} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {certifications.map((cert, idx) => (
                        <CertCard key={cert.id} cert={cert} idx={idx} />
                    ))}
                </div>

                <FadeUp delay={0.2}>
                    <div className="mt-8 p-5 bg-paper-dark border border-ink/10 flex items-center justify-between">
                        <span className="font-label text-[9px] uppercase tracking-widest text-ink/40">
                            TOTAL_CREDENTIALS
                        </span>
                        <span
                            className="font-headline text-2xl font-black"
                            style={{ color: '#00FF41' }}
                        >
                            {certifications.length}
                        </span>
                    </div>
                </FadeUp>
            </section>
        </div>
    );
};

export default Skills;
