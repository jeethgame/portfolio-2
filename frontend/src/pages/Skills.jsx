import React from 'react';
import { portfolioData } from '../mock/portfolioData';
import { ScrambleText } from '../components/Shared/ScrambleText';
import SkillBadge from '../components/UI/SkillBadge';

const SectionHeader = ({ title, label, color = 'text-clr-blue' }) => (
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

const HUDSection = ({ title, icon, items, colorClass }) => (
    <div className={`hud-section ${colorClass}`}>
        <div className="hud-section-header">
            <span className="icon">{icon}</span>
            <h3>{title}</h3>
            <span className="count">{items.length} Items</span>
        </div>
        <div className="skill-items-grid">
            {items.map((skill) => (
                <SkillBadge 
                    key={skill.name} 
                    icon={skill.icon} 
                    name={skill.name}
                    version={skill.version}
                    description={skill.description}
                />
            ))}
        </div>
    </div>
);

const Skills = () => {
    const { skills, certifications } = portfolioData;

    const skillSections = [
        { title: 'LANGUAGES', icon: '🔌', items: skills.languages, color: 'card-blue' },
        { title: 'FRONTEND', icon: '⚛️', items: skills.frontend, color: 'card-green' },
        { title: 'BACKEND & APIS', icon: '🚂', items: skills.backend, color: 'card-purple' },
        { title: 'DATABASES', icon: '🗄️', items: skills.databases, color: 'card-red' },
        { title: 'DEVOPS & TOOLS', icon: '⚙️', items: skills.devops, color: 'card-amber' },
        { title: 'AI & ML', icon: '🧠', items: skills.aiml, color: 'card-pink' },
    ];

    return (
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-20">
            {/* ── SKILLS SECTION ────────────────────────────────── */}
            <section className="mb-20">
                <SectionHeader title="EXPERTISE_MAP" label="[TECHNICAL_STACK]" color="text-clr-purple" />
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillSections.map((section, idx) => (
                        <HUDSection 
                            key={section.title}
                            title={section.title}
                            icon={section.icon}
                            items={section.items}
                            colorClass={section.color}
                        />
                    ))}
                </div>
            </section>

            {/* ── CERTIFICATIONS ────────────────────────────────── */}
            <section>
                <SectionHeader title="VERIFIED_CERTS" label="[CREDENTIALS]" color="text-clr-pink" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {certifications.map((cert, idx) => (
                        <div key={cert.id} className={`soft-card p-6 flex items-start gap-5 bg-white group hover:text-white transition-all ${idx % 2 === 0 ? 'card-blue hover:bg-clr-blue' : 'card-purple hover:bg-clr-purple'}`}>
                            <div className={`w-10 h-10 rounded-xl bg-foreground text-background flex items-center justify-center shrink-0 border-2 border-foreground group-hover:border-white transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                                <span className="text-lg">{cert.icon}</span>
                            </div>
                            <div>
                                <h3 className="font-heading font-black text-lg uppercase mb-1.5 leading-tight">{cert.title}</h3>
                                <p className="font-mono text-[9px] font-bold opacity-60 mb-4 uppercase">{cert.issuer} // {cert.date}</p>
                                <a 
                                    href={cert.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="font-mono text-[10px] font-bold uppercase opacity-70 group-hover:opacity-100 transition-opacity hover:underline"
                                >
                                    VERIFY → 
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Skills;