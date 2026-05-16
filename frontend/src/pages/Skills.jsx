import React from 'react';
import { Award, ExternalLink, Cpu, Binary, Database, Layout, Code, Server } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import { ScrambleText } from '../components/Shared/ScrambleText';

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

const Skills = () => {
    const { skills, certifications } = portfolioData;

    const skillGroups = [
        { category: 'TECHNICAL_SKILLS', items: skills.technical, icon: Code, color: 'text-clr-blue', card: 'card-blue', bar: 'bg-clr-blue' },
        { category: 'DEVELOPER_TOOLS', items: skills.tools, icon: Server, color: 'text-clr-amber', card: 'card-amber', bar: 'bg-clr-amber' },
    ];

    return (
        <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-20">
            <section className="mb-16">
                <SectionHeader title="THE_SKILLS" label="[EXPERTISE]" color="text-clr-purple" />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {skillGroups.map((group) => (
                        <div key={group.category} className={`soft-card ${group.card}`}>
                            <div className={`p-4 flex items-center gap-3 border-b-2 border-foreground bg-foreground text-background`}>
                                <group.icon size={20} className={group.color} />
                                <h3 className="font-heading text-lg font-bold">{group.category}</h3>
                            </div>
                            <div className="p-6 space-y-5 bg-white">
                                {group.items.map((item) => (
                                    <div key={item.name}>
                                        <div className="flex justify-between font-heading font-black text-sm mb-1.5 uppercase">
                                            <span>{item.name}</span>
                                            {item.level && <span className={group.color}>{item.level}%</span>}
                                        </div>
                                        {item.level ? (
                                            <div className="h-5 rounded-lg border-2 border-foreground bg-background p-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                                <div 
                                                    className={`h-full rounded-sm ${group.bar}`}
                                                    style={{ width: `${item.level}%` }}
                                                />
                                            </div>
                                        ) : (
                                            <div className="font-mono text-[9px] font-bold opacity-40 uppercase flex items-center gap-1.5">
                                                <div className={`w-1.5 h-1.5 rounded-full bg-current animate-pulse ${group.color}`} />
                                                STABLE_PROFICIENCY
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <SectionHeader title="VERIFIED_CERTS" label="[CREDENTIALS]" color="text-clr-pink" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {certifications.map((cert, idx) => (
                        <div key={cert.id} className={`soft-card p-6 flex items-start gap-5 bg-white group hover:text-white transition-all ${idx % 2 === 0 ? 'card-blue hover:bg-clr-blue' : 'card-purple hover:bg-clr-purple'}`}>
                            <div className={`w-10 h-10 rounded-xl bg-foreground text-background flex items-center justify-center shrink-0 border-2 border-foreground group-hover:border-white transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                                <Award size={20} />
                            </div>
                            <div>
                                <h3 className="font-heading font-black text-lg uppercase mb-1.5 leading-tight">{cert.title}</h3>
                                <p className="font-mono text-[9px] font-bold opacity-60 mb-4 uppercase">{cert.issuer} // {cert.date}</p>
                                <a 
                                    href={cert.link} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className={`soft-btn-ghost text-[9px] font-black uppercase px-3 py-1.5 border-2 border-current rounded-full inline-flex items-center gap-2 group-hover:bg-white transition-all ${idx % 2 === 0 ? 'text-clr-blue' : 'text-clr-purple'}`}
                                >
                                    VERIFY <ExternalLink size={10} />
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