import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, FileText, Code2, ArrowRight } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';

const ACCENT = '#FF4D00';

const HudInput = ({ label, type = 'text', placeholder, value, onChange, required, as: As = 'input', rows }) => (
    <div>
        <label className="font-mono text-[9px] uppercase tracking-widest text-white/35 mb-2 block">
            {label}
        </label>
        <div className="relative" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(8,8,8,0.5)' }}>
            <span
                className="absolute pointer-events-none"
                style={{ top: '-1px', left: '-1px', width: '10px', height: '10px', borderTop: `1px solid ${ACCENT}`, borderLeft: `1px solid ${ACCENT}` }}
            />
            <As
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                rows={rows}
                className="w-full px-4 py-3 bg-transparent font-mono text-xs text-white placeholder-white/20 focus:outline-none resize-none"
            />
        </div>
    </div>
);

const Contact = () => {
    const { personal, socialLinks } = portfolioData;
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
        setTimeout(() => setSent(false), 4000);
        setForm({ name: '', email: '', message: '' });
    };

    const socials = [
        { label: 'EMAIL', val: personal.email, href: `mailto:${personal.email}`, Icon: Mail },
        { label: 'GITHUB', val: '@Prajeeth-12', href: socialLinks.github, Icon: Github },
        { label: 'LINKEDIN', val: '/in/prajeeth-h', href: socialLinks.linkedin, Icon: Linkedin },
        { label: 'LEETCODE', val: '/Prajeeth-12', href: socialLinks.leetcode, Icon: Code2 },
    ];

    return (
        <div className="text-white pt-16">

            {/* ── Header ─────────────────────────────────────── */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                    <div className="flex items-baseline gap-4 mb-2">
                        <span className="font-mono text-xl font-bold" style={{ color: ACCENT }}>● {'>'}</span>
                        <h1 className="font-heading font-black text-4xl sm:text-5xl uppercase tracking-tight">
                            CONNECTION_TERMINAL
                        </h1>
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 ml-9">
                        // OPEN_FOR_TRANSMISSION
                    </p>
                </motion.div>
            </section>

            {/* ── Body ───────────────────────────────────────── */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24">
                <div className="grid grid-cols-12 gap-12 items-start">

                    {/* Left: CTA + socials */}
                    <motion.div
                        className="col-span-12 lg:col-span-5 space-y-12"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <div>
                            <h2
                                className="font-heading font-black uppercase text-white leading-none tracking-tight mb-8"
                                style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
                            >
                                READY_FOR<br />TRANSMISSION?
                            </h2>
                            <p className="font-mono text-xs text-white/40 leading-relaxed max-w-sm">
                                I'm actively looking for internship and fresher opportunities in AI/ML and full-stack development.
                                Let's build something exceptional together.
                            </p>
                        </div>

                        {/* Resume quick-link */}
                        <a
                            href={personal.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative inline-flex items-center gap-3 px-7 py-3 border-2 border-white font-mono text-[11px] uppercase tracking-[0.15em] text-white hover:bg-white hover:text-black transition-all duration-200"
                        >
                            <span className="absolute pointer-events-none" style={{ top: '-3px', left: '-3px', width: '10px', height: '10px', borderTop: `2px solid ${ACCENT}`, borderLeft: `2px solid ${ACCENT}` }} />
                            <FileText size={14} /> DOWNLOAD_RESUME_V2
                        </a>

                        {/* Social links */}
                        <div className="space-y-3">
                            <p className="font-mono text-[9px] text-white/25 uppercase tracking-widest mb-4">
                                [CONNECT_CHANNELS]
                            </p>
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex justify-between items-center pb-3 group transition-all duration-200"
                                    style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
                                >
                                    <div className="flex items-center gap-3">
                                        <s.Icon size={13} style={{ color: 'rgba(255,255,255,0.3)' }} />
                                        <span className="font-mono text-[9px] text-white/30 uppercase group-hover:text-[#FF4D00] transition-colors">
                                            {s.label}
                                        </span>
                                    </div>
                                    <span className="font-mono text-[11px] text-white group-hover:translate-x-1 transition-transform duration-200">
                                        {s.val}
                                    </span>
                                </a>
                            ))}
                        </div>

                        {/* Status footer */}
                        <div
                            className="p-5 space-y-3"
                            style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(8,8,8,0.5)' }}
                        >
                            <div className="flex justify-between items-center">
                                <span className="font-mono text-[9px] text-white/30 uppercase">UPTIME</span>
                                <span className="font-mono text-[9px]" style={{ color: ACCENT }}>99.9%</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-mono text-[9px] text-white/30 uppercase">RESPONSE_TIME</span>
                                <span className="font-mono text-[9px] text-white/60">{'< 24 HRS'}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-mono text-[9px] text-white/30 uppercase">STATUS</span>
                                <div className="flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#00FF94] animate-pulse" />
                                    <span className="font-mono text-[9px] text-[#00FF94]">ONLINE</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Contact form */}
                    <motion.div
                        className="col-span-12 lg:col-span-7"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div
                            className="relative p-8 sm:p-10"
                            style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(8,8,8,0.5)' }}
                        >
                            <span
                                className="absolute pointer-events-none"
                                style={{ top: '-1px', left: '-1px', width: '18px', height: '18px', borderTop: `2px solid ${ACCENT}`, borderLeft: `2px solid ${ACCENT}` }}
                            />
                            <span
                                className="absolute pointer-events-none"
                                style={{ bottom: '-1px', right: '-1px', width: '18px', height: '18px', borderBottom: `2px solid rgba(255,255,255,0.2)`, borderRight: `2px solid rgba(255,255,255,0.2)` }}
                            />

                            <p className="font-mono text-[9px] text-white/25 uppercase tracking-widest mb-8">
                                [INITIATE_TRANSMISSION]
                            </p>

                            {sent ? (
                                <div className="text-center py-16 space-y-4">
                                    <p className="font-mono text-sm text-[#00FF94] uppercase tracking-widest">
                                        TRANSMISSION_SENT ✓
                                    </p>
                                    <p className="font-mono text-xs text-white/30">
                                        // MESSAGE RECEIVED — RESPONSE INCOMING
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <HudInput
                                        label="IDENTIFIER [NAME]"
                                        placeholder="Your full name..."
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        required
                                    />
                                    <HudInput
                                        label="RELAY_ADDRESS [EMAIL]"
                                        type="email"
                                        placeholder="your@email.com"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        required
                                    />
                                    <HudInput
                                        label="TRANSMISSION [MESSAGE]"
                                        as="textarea"
                                        rows={6}
                                        placeholder="Tell me about the role or project..."
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                        required
                                    />

                                    <button
                                        type="submit"
                                        className="relative w-full flex items-center justify-center gap-3 py-4 border-2 border-white font-mono text-[12px] uppercase tracking-[0.15em] text-white hover:bg-white hover:text-black transition-all duration-200"
                                    >
                                        <span className="absolute pointer-events-none" style={{ top: '-3px', left: '-3px', width: '10px', height: '10px', borderTop: `2px solid ${ACCENT}`, borderLeft: `2px solid ${ACCENT}` }} />
                                        <Send size={14} /> SEND_TRANSMISSION
                                    </button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
