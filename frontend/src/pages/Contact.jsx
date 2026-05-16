import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Linkedin, Github, MessageSquare, Terminal, MapPin, ArrowRight } from 'lucide-react';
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

const Contact = () => {
    const { personal, socialLinks } = portfolioData;
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('MESSAGE_TRANSMITTED_SUCCESSFULLY');
        setTimeout(() => setStatus(''), 5000);
    };

    return (
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-32">
            <section className="mb-20">
                <SectionHeader title="THE_CONNECT" label="[05_CONNECT]" />
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Info Side */}
                    <div className="lg:col-span-5 space-y-8">
                        <div className="brutalist-card p-10 bg-accent text-white">
                            <h3 className="brutalist-heading text-3xl mb-6">REACH_OUT</h3>
                            <p className="font-mono text-sm font-bold leading-relaxed mb-10 opacity-90">
                                OPEN FOR COLLABORATION ON AI RESEARCH, ML DEPLOYMENT, AND HIGH-IMPACT SOFTWARE ARCHITECTURE.
                            </p>
                            <div className="space-y-4 font-mono text-xs font-black uppercase">
                                <a href={`mailto:${personal.email}`} className="flex items-center gap-4 hover:underline">
                                    <Mail size={18} /> {personal.email}
                                </a>
                                <div className="flex items-center gap-4">
                                    <MapPin size={18} /> {personal.location}
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="brutalist-card p-6 flex flex-col items-center justify-center gap-3 group">
                                <Linkedin size={24} className="group-hover:text-accent" />
                                <span className="font-mono text-[10px] font-black uppercase tracking-widest">LINKEDIN</span>
                            </a>
                            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="brutalist-card p-6 flex flex-col items-center justify-center gap-3 group">
                                <Github size={24} className="group-hover:text-accent" />
                                <span className="font-mono text-[10px] font-black uppercase tracking-widest">GITHUB</span>
                            </a>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="lg:col-span-7">
                        <form onSubmit={handleSubmit} className="brutalist-card p-8 sm:p-12 space-y-8">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="font-mono text-xs font-black uppercase">FULL_NAME_</label>
                                    <input 
                                        type="text" 
                                        required 
                                        className="w-full bg-background border-4 border-foreground p-4 font-mono font-bold focus:outline-none focus:bg-accent focus:text-white transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="font-mono text-xs font-black uppercase">EMAIL_ADDRESS_</label>
                                    <input 
                                        type="email" 
                                        required 
                                        className="w-full bg-background border-4 border-foreground p-4 font-mono font-bold focus:outline-none focus:bg-accent focus:text-white transition-colors"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="font-mono text-xs font-black uppercase">MESSAGE_BODY_</label>
                                <textarea 
                                    rows="6" 
                                    required 
                                    className="w-full bg-background border-4 border-foreground p-4 font-mono font-bold focus:outline-none focus:bg-accent focus:text-white transition-colors resize-none"
                                />
                            </div>
                            
                            <button type="submit" className="brutalist-btn w-full justify-center text-xl">
                                SEND_MESSAGE <Send size={24} />
                            </button>

                            {status && (
                                <div className="p-4 bg-[#00FF94] text-black font-mono text-xs font-black uppercase text-center border-4 border-black">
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
