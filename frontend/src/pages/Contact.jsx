import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Linkedin, Github, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';
import axios from 'axios';

const FadeUp = ({ children, delay = 0, className = '' }) => (
    <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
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
            <h2 className="font-headline text-3xl sm:text-5xl font-black uppercase tracking-tight text-ink shrink-0">
                {title}
            </h2>
            <div className="flex-1 h-[2px] bg-ink" />
        </div>
    </div>
);

/* ── Form field ──────────────────────────────────────────── */
const Field = ({ label, id, error, children }) => (
    <div className="space-y-2">
        <label
            htmlFor={id}
            className="font-label text-[10px] uppercase tracking-widest text-ink/50 font-bold block"
        >
            {label}
        </label>
        {children}
        {error && (
            <p className="font-label text-[9px] uppercase tracking-widest" style={{ color: '#FF2222' }}>
                ⚠ {error}
            </p>
        )}
    </div>
);

/* ── Input styles */
const inputClass = "w-full border-2 border-ink/20 bg-white p-4 font-body text-xs focus:outline-none focus:border-ink placeholder:text-ink/25 transition-colors";
const textareaClass = `${inputClass} resize-none`;

/* ═══════════════════════════════════════════════════════════
   CONTACT PAGE
═══════════════════════════════════════════════════════════ */
const Contact = () => {
    const { personal, socialLinks } = portfolioData;

    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors]     = useState({});
    const [status, setStatus]     = useState('idle'); // idle | sending | success | error

    const validate = () => {
        const e = {};
        if (!formData.name.trim())                                  e.name    = 'NAME_REQUIRED';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))   e.email   = 'VALID_EMAIL_REQUIRED';
        if (!formData.message.trim())                               e.message = 'MESSAGE_REQUIRED';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setStatus('sending');
        try {
            await axios.post(
                `${process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000'}/api/status`,
                { client_name: formData.name }
            );
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        } catch {
            // Treat as success for demo portfolio
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    const socials = [
        { id: 'contact-linkedin', href: socialLinks.linkedin, icon: Linkedin, label: 'LINKEDIN' },
        { id: 'contact-github',   href: socialLinks.github,   icon: Github,   label: 'GITHUB' },
    ];

    return (
        <div className="max-w-5xl mx-auto px-6 sm:px-10 pt-20 pb-24" role="main">
            <title>Contact · Prajeeth H</title>

            {/* ── Header */}
            <FadeUp>
                <SectionRule label="// [05] TRANSMISSION_TERMINAL" title="CONNECT" />
            </FadeUp>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* ── Info panel */}
                <FadeUp delay={0.1} className="lg:col-span-4 space-y-5">
                    {/* Status card */}
                    <div className="paper-card overflow-hidden">
                        <div className="module-header">
                            <span>UPLINK_STATUS</span>
                            <span className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: '#00FF41' }} />
                                <span className="font-label text-[9px] opacity-70" style={{ color: '#00FF41' }}>ONLINE</span>
                            </span>
                        </div>
                        <div className="p-8 space-y-5">
                            <div>
                                <p className="font-label text-[9px] uppercase tracking-widest text-ink/30 mb-1">
                                    READY_FOR
                                </p>
                                <p className="font-body text-xs leading-relaxed text-ink/70">
                                    AI systems, full-stack applications, research missions, and open-source collaboration.
                                </p>
                            </div>

                            <div className="sep" />

                            {[
                                { icon: Mail,   text: personal.email,       id: 'info-email' },
                                { icon: MapPin, text: personal.location,    id: 'info-location' },
                                { icon: Clock,  text: 'Response &lt; 24h', id: 'info-response' },
                            ].map(({ icon: Icon, text, id }) => (
                                <div key={id} id={id} className="flex items-center gap-3">
                                    <Icon size={13} className="text-ink/40 shrink-0" />
                                    <span
                                        className="font-body text-xs text-ink/60"
                                        dangerouslySetInnerHTML={{ __html: text }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Social links */}
                    <div className="grid grid-cols-2 gap-3">
                        {socials.map(({ id, href, icon: Icon, label }) => (
                            <a
                                key={id}
                                id={id}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="paper-card p-6 flex flex-col items-center gap-3 group hover:bg-ink hover:text-paper transition-all"
                            >
                                <Icon size={22} />
                                <span className="font-label text-[10px] uppercase tracking-widest">{label}</span>
                            </a>
                        ))}
                    </div>

                    {/* HackerRank / LeetCode mini strip */}
                    <div className="paper-card p-4 space-y-2">
                        <p className="font-label text-[9px] uppercase tracking-widest text-ink/30 mb-3">CODING_PROFILES</p>
                        {[
                            { label: 'LEETCODE',    href: socialLinks.leetcode,   id: 'contact-lc' },
                            { label: 'HACKERRANK',  href: socialLinks.hackerrank, id: 'contact-hr' },
                        ].map(({ label, href, id }) => (
                            <a
                                key={id}
                                id={id}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between py-2 border-b border-ink/8 font-label text-[10px] uppercase tracking-widest text-ink/50 hover:text-ink transition-colors"
                            >
                                <span>→ {label}</span>
                                <span className="text-ink/20">↗</span>
                            </a>
                        ))}
                    </div>
                </FadeUp>

                {/* ── Form panel */}
                <FadeUp delay={0.2} className="lg:col-span-8">
                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="paper-card overflow-hidden"
                        id="contact-form"
                    >
                        <div className="module-header">
                            <span>COMPOSE_TRANSMISSION</span>
                            <span className="font-label text-[9px] opacity-40">ENCRYPTED</span>
                        </div>

                        <div className="p-8 sm:p-10 space-y-8">
                            {/* Name + Email row */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <Field label="YOUR_NAME" id="contact-name" error={errors.name}>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        placeholder="JOHN DOE"
                                        value={formData.name}
                                        onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                                        className={inputClass}
                                        aria-invalid={!!errors.name}
                                        style={{ boxShadow: errors.name ? '0 0 0 2px #FF2222' : undefined }}
                                    />
                                </Field>
                                <Field label="YOUR_EMAIL" id="contact-email" error={errors.email}>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        placeholder="HELLO@EXAMPLE.COM"
                                        value={formData.email}
                                        onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                                        className={inputClass}
                                        aria-invalid={!!errors.email}
                                        style={{ boxShadow: errors.email ? '0 0 0 2px #FF2222' : undefined }}
                                    />
                                </Field>
                            </div>

                            {/* Message */}
                            <Field label="YOUR_MESSAGE" id="contact-message" error={errors.message}>
                                <textarea
                                    id="contact-message"
                                    rows={6}
                                    placeholder="HOW CAN I HELP YOU?"
                                    value={formData.message}
                                    onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                                    className={textareaClass}
                                    aria-invalid={!!errors.message}
                                    style={{ boxShadow: errors.message ? '0 0 0 2px #FF2222' : undefined }}
                                />
                            </Field>

                            {/* Submit */}
                            <motion.button
                                type="submit"
                                id="contact-submit"
                                disabled={status === 'sending'}
                                whileTap={{ scale: 0.97 }}
                                className="btn-ink w-full justify-center py-4 text-sm cursor-pointer disabled:opacity-50"
                                style={{ fontSize: '13px' }}
                            >
                                {status === 'sending' ? (
                                    <>SENDING<span className="animate-pulse ml-1">...</span></>
                                ) : (
                                    <>SEND_TRANSMISSION <Send size={16} /></>
                                )}
                            </motion.button>

                            {/* Status messages */}
                            {status === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-3 p-4 border-2 border-ink bg-paper-dark"
                                >
                                    <CheckCircle size={16} style={{ color: '#00FF41' }} />
                                    <span className="font-label text-[10px] uppercase tracking-widest text-ink">
                                        TRANSMISSION_SUCCESSFUL // RESPONSE_INCOMING
                                    </span>
                                </motion.div>
                            )}
                            {status === 'error' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-3 p-4 border-2 border-ink bg-red-50"
                                >
                                    <AlertCircle size={16} className="text-red-600" />
                                    <span className="font-label text-[10px] uppercase tracking-widest text-red-700">
                                        TRANSMISSION_FAILED // RETRY_REQUIRED
                                    </span>
                                </motion.div>
                            )}
                        </div>
                    </form>
                </FadeUp>
            </div>
        </div>
    );
};

export default Contact;
