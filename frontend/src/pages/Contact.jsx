import React, { useState } from 'react';
import { Send, Mail, Linkedin, Github, MapPin } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import { ScrambleText } from '../components/Shared/ScrambleText';

const SectionHeader = ({ title, label }) => (
    <div className="mb-12">
        <h2 className="font-heading font-black text-3xl sm:text-5xl text-foreground">
            <ScrambleText text={title} />
        </h2>
        {label && (
            <p className="font-mono text-xs uppercase font-bold mt-1 text-accent">
                {label}
            </p>
        )}
    </div>
);

const Contact = () => {
    const { personal, socialLinks } = portfolioData;
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('TRANSMISSION_SUCCESS');
        setTimeout(() => setStatus(''), 5000);
    };

    return (
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-24">
            <section className="mb-16">
                <SectionHeader title="THE_CONNECT" label="[CONTACT]" />
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Info Side */}
                    <div className="lg:col-span-5 space-y-8">
                        <div className="soft-card p-10 bg-accent text-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                            <h3 className="font-heading text-3xl font-black mb-6">SAY_HELLO!</h3>
                            <p className="font-mono text-xs font-bold leading-relaxed mb-10 opacity-90 bg-white/10 p-6 rounded-[20px] border border-white/20">
                                READY TO COLLABORATE ON AI SYSTEMS, FULL-STACK APPLICATIONS, AND RESEARCH MISSIONS.
                            </p>
                            <div className="space-y-4 font-mono text-[11px] font-black uppercase">
                                <a href={`mailto:${personal.email}`} className="flex items-center gap-3 bg-white/10 p-3.5 rounded-xl border border-white/20 hover:bg-white hover:text-accent transition-all">
                                    <Mail size={16} /> {personal.email}
                                </a>
                                <div className="flex items-center gap-3 bg-white/10 p-3.5 rounded-xl border border-white/20">
                                    <MapPin size={16} /> {personal.location}
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="soft-card p-6 flex flex-col items-center justify-center gap-3 bg-white hover:bg-foreground hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group">
                                <Linkedin size={20} />
                                <span className="font-heading font-black text-[10px] uppercase tracking-widest">LINKEDIN</span>
                            </a>
                            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="soft-card p-6 flex flex-col items-center justify-center gap-3 bg-white hover:bg-foreground hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group">
                                <Github size={20} />
                                <span className="font-heading font-black text-[10px] uppercase tracking-widest">GITHUB</span>
                            </a>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="lg:col-span-7">
                        <form onSubmit={handleSubmit} className="soft-card p-8 sm:p-12 space-y-8 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="font-heading font-black text-xs uppercase tracking-tighter">YOUR_NAME</label>
                                    <input 
                                        type="text" 
                                        required 
                                        placeholder="JOHN DOE"
                                        className="w-full bg-background border-2 border-foreground p-4 rounded-xl font-mono text-sm font-bold focus:outline-none focus:ring-4 focus:ring-accent/10 placeholder:opacity-20"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="font-heading font-black text-xs uppercase tracking-tighter">YOUR_EMAIL</label>
                                    <input 
                                        type="email" 
                                        required 
                                        placeholder="HELLO@EXAMPLE.COM"
                                        className="w-full bg-background border-2 border-foreground p-4 rounded-xl font-mono text-sm font-bold focus:outline-none focus:ring-4 focus:ring-accent/10 placeholder:opacity-20"
                                    />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="font-heading font-black text-xs uppercase tracking-tighter">YOUR_MESSAGE</label>
                                <textarea 
                                    rows="5" 
                                    required 
                                    placeholder="HOW CAN I HELP YOU?"
                                    className="w-full bg-background border-2 border-foreground p-4 rounded-xl font-mono text-sm font-bold focus:outline-none focus:ring-4 focus:ring-accent/10 resize-none placeholder:opacity-20"
                                />
                            </div>
                            
                            <button type="submit" className="soft-btn w-full justify-center text-lg py-4 rounded-2xl">
                                SEND <Send size={20} />
                            </button>

                            {status && (
                                <div className="p-4 bg-accent text-white font-heading font-black text-base uppercase text-center rounded-xl border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                    {status}
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
