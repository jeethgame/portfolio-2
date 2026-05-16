import React from 'react';
import { Code, Server, Layout, Award, ExternalLink, ChevronRight, Binary, Cpu, Database } from 'lucide-react';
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

const Skills = () => {
    const { skills, certifications } = portfolioData;

    return (
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-32">
            <section className="mb-24">
                <SectionHeader title="THE_EXPERTISE" label="[04_EXPERTISE]" />
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skillGroup) => (
                        <div key={skillGroup.category} className="brutalist-card">
                            <div className="bg-foreground text-background p-6 border-b-4 border-foreground">
                                <h3 className="brutalist-heading text-2xl">{skillGroup.category.replace(' ', '_')}</h3>
                            </div>
                            <div className="p-8 space-y-6">
                                {skillGroup.items.map((item) => (
                                    <div key={item.name}>
                                        <div className="flex justify-between font-mono text-xs font-black mb-2 uppercase">
                                            <span>{item.name}</span>
                                            <span className="text-accent">{item.level}%</span>
                                        </div>
                                        <div className="h-6 border-2 border-foreground bg-background p-1">
                                            <div 
                                                className="h-full bg-foreground"
                                                style={{ width: `${item.level}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <SectionHeader title="VERIFIED_CREDENTIALS" label="CERTIFICATION_LOG" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {certifications.map((cert) => (
                        <div key={cert.id} className="brutalist-card p-8 flex items-start gap-6 hover:bg-accent hover:text-white transition-colors group">
                            <div className="bg-foreground text-background p-4 border-2 border-foreground group-hover:border-white">
                                <Award size={24} />
                            </div>
                            <div>
                                <h3 className="font-heading font-black text-xl uppercase mb-2 leading-tight">{cert.title}</h3>
                                <p className="font-mono text-xs font-bold opacity-60 mb-4 uppercase">{cert.issuer} // {cert.date}</p>
                                <a 
                                    href={cert.link} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="font-mono text-[10px] font-black uppercase border-b-2 border-current flex items-center gap-2 inline-flex"
                                >
                                    VERIFY_CERT <ExternalLink size={12} />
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