import React, { useState } from 'react';
import { Send, Mail, Linkedin, Github, MapPin } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import { ScrambleText } from '../components/Shared/ScrambleText';

const SectionHeader = ({ title, label, color = 'text-clr-purple' }) => (
    <div className="mb-12">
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

const Contact = () => {
    const { personal, socialLinks } = portfolioData;
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('TRANSMISSION_SUCCESS');
        setTimeout(() => setStatus(''), 5000);
    };

    return (
        <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-24">
            <section className="mb-16">
                <SectionHeader title="THE_CONNECT" label="[CONTACT]" color="text-clr-purple" />
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Info Side */}
                    <div className="lg:col-span-5 space-y-8">
                        <div className="soft-card p-10 bg-grad-purple text-white shadow-[10px_10px_0px_0px_#9333EA] border-4 border-foreground relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/2" />
                            <h3 className="font-heading text-4xl font-black mb-6 relative z-10">SAY_HELLO!</h3>
                            <p className="font-mono text-xs font-bold leading-relaxed mb-10 opacity-90 bg-black/10 p-6 rounded-[20px] border-2 border-black/5 relative z-10">
                                READY TO COLLABORATE ON AI SYSTEMS, FULL-STACK APPLICATIONS, AND RESEARCH MISSIONS.
                            </p>
                            <div className="space-y-4 font-mono text-xs font-black uppercase relative z-10">
                                <a href={`mailto:${personal.email}`} className="flex items-center gap-3 bg-white/20 p-4 rounded-xl border-2 border-white/30 hover:bg-white hover:text-clr-purple transition-all shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">
                                    <Mail size={18} /> {personal.email}
                                </a>
                                <div className="flex items-center gap-3 bg-white/20 p-4 rounded-xl border-2 border-white/30 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">
                                    <MapPin size={18} /> {personal.location}
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="soft-card p-8 flex flex-col items-center justify-center gap-3 bg-white hover:bg-clr-blue hover:text-white transition-all shadow-[6px_6px_0px_0px_#3B82F6] card-blue border-4 border-foreground group">
                                <Linkedin size={28} />
                                <span className="font-heading font-black text-xs uppercase tracking-widest">LINKEDIN</span>
                            </a>
                            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="soft-card p-8 flex flex-col items-center justify-center gap-3 bg-white hover:bg-foreground hover:text-white transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,0.8)] border-4 border-foreground group">
                                <Github size={28} />
                                <span className="font-heading font-black text-xs uppercase tracking-widest">GITHUB</span>
                            </a>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="lg:col-span-7">
                        <form onSubmit={handleSubmit} className="soft-card p-8 sm:p-12 space-y-10 bg-white shadow-[12px_12px_0px_0px_#9333EA] border-4 border-foreground">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                                <div className="space-y-4">
                                    <label className="font-heading font-black text-sm uppercase tracking-tighter text-clr-purple">YOUR_NAME</label>
                                    <input 
                                        type="text" 
                                        required 
                                        placeholder="JOHN DOE"
                                        className="w-full bg-purple-50 border-4 border-foreground p-5 rounded-2xl font-mono text-base font-bold focus:outline-none focus:ring-8 focus:ring-clr-purple/10 placeholder:opacity-30 shadow-[4px_4px_0px_0px_#9333EA]"
                                    />
                                </div>
                                <div className="space-y-4">
                                    <label className="font-heading font-black text-sm uppercase tracking-tighter text-clr-purple">YOUR_EMAIL</label>
                                    <input 
                                        type="email" 
                                        required 
                                        placeholder="HELLO@EXAMPLE.COM"
                                        className="w-full bg-purple-50 border-4 border-foreground p-5 rounded-2xl font-mono text-base font-bold focus:outline-none focus:ring-8 focus:ring-clr-purple/10 placeholder:opacity-30 shadow-[4px_4px_0px_0px_#9333EA]"
                                    />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className="font-heading font-black text-sm uppercase tracking-tighter text-clr-purple">YOUR_MESSAGE</label>
                                <textarea 
                                    rows="5" 
                                    required 
                                    placeholder="HOW CAN I HELP YOU?"
                                    className="w-full bg-purple-50 border-4 border-foreground p-5 rounded-2xl font-mono text-base font-bold focus:outline-none focus:ring-8 focus:ring-clr-purple/10 resize-none placeholder:opacity-30 shadow-[4px_4px_0px_0px_#9333EA]"
                                />
                            </div>
                            
                            <button type="submit" className="soft-btn btn-purple w-full justify-center text-xl py-5 rounded-3xl border-4 border-foreground shadow-[6px_6px_0px_0px_#4C1D95]">
                                SEND_TRANSMISSION <Send size={24} />
                            </button>

                            {status && (
                                <div className="p-5 bg-clr-green text-white font-heading font-black text-lg uppercase text-center rounded-2xl border-4 border-foreground shadow-[6px_6px_0px_0px_#166534]">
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
