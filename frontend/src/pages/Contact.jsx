import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Linkedin, Github, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { portfolioData } from '../mock/portfolioData';
import TextBorderAnimation from '../components/UI/TextBorderAnimation';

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

/* ── Form field ──────────────────────────────────────────── */
const Field = ({ label, id, error, children }) => (
    <div className="space-y-2">
        <label
            htmlFor={id}
            className="font-label text-[11px] uppercase tracking-widest text-[var(--form-text)] font-black block"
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
const inputClass = "w-full rounded-sm border-2 border-ink bg-white px-4 py-3 font-body text-xs focus:outline-none focus:border-[var(--accent)] placeholder:text-ink/35 transition-all shadow-[3px_3px_0px_0px_var(--form-shadow)]";
const textareaClass = `${inputClass} resize-none`;

/* ═══════════════════════════════════════════════════════════
   CONTACT PAGE
═══════════════════════════════════════════════════════════ */
const Contact = () => {
    const { personal, socialLinks } = portfolioData;

    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors]     = useState({});
    const [status, setStatus]     = useState('idle'); // idle | sending | success | error

    // Initialize EmailJS
    React.useEffect(() => {
        emailjs.init(process.env.REACT_APP_EMAILJS_PUBLIC_KEY);
    }, []);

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
            await emailjs.send(
                process.env.REACT_APP_EMAILJS_SERVICE_ID,
                process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
                {
                    to_email: personal.email,
                    from_name: formData.name,
                    from_email: formData.email,
                    message: formData.message,
                }
            );
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        } catch (error) {
            console.error('EmailJS error:', error);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    const socials = [
        { id: 'contact-linkedin', href: socialLinks.linkedin, icon: Linkedin, label: 'LINKEDIN' },
        { id: 'contact-github',   href: socialLinks.github,   icon: Github,   label: 'GITHUB' },
    ];

    return (
        <div className="mx-auto w-full max-w-[1400px] px-5 pt-20 pb-24 sm:px-8 lg:px-12 2xl:px-8" role="main">
            <title>Contact · Prajeeth H</title>

            {/* ── Header */}
            <FadeUp>
                <SectionRule label="// [05] TRANSMISSION_TERMINAL" title="CONNECT" />
            </FadeUp>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* ── Info panel */}
                <FadeUp delay={0.1} className="lg:col-span-4 space-y-5">
                    {/* Status card */}
                    <div className="contact-info-card paper-card overflow-hidden">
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
                                className={`contact-social-card paper-card p-6 flex flex-col items-center gap-3 group hover:bg-ink hover:text-paper transition-all ${id === 'contact-linkedin' ? 'contact-social-linkedin' : ''} ${id === 'contact-github' ? 'contact-social-github' : ''}`}
                            >
                                <Icon size={22} />
                                <span className="font-label text-[10px] uppercase tracking-widest">{label}</span>
                            </a>
                        ))}
                    </div>

                    {/* HackerRank / LeetCode mini strip */}
                    <div className="contact-profile-card paper-card p-4 space-y-2">
                        <p className="font-label text-[9px] uppercase tracking-widest text-ink/30 mb-3">CODING_PROFILES</p>
                        {[
                            { label: 'LEETCODE', href: socialLinks.leetcode, id: 'contact-lc', icon: '/imgs/leetcode.svg' },
                            { label: 'HACKERRANK', href: socialLinks.hackerrank, id: 'contact-hr', icon: '/imgs/hackerrank.svg' },
                        ].map(({ label, href, id, icon }) => (
                            <a
                                key={id}
                                id={id}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between py-2 border-b border-ink/8 font-label text-[10px] uppercase tracking-widest text-ink/50 hover:text-ink transition-colors"
                            >
                                <span className="inline-flex items-center gap-2">
                                    <img src={icon} alt={`${label} icon`} className="w-4 h-4 object-contain" />
                                    <span>→ {label}</span>
                                </span>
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
                        className="relative overflow-hidden rounded-2xl border-2 border-ink bg-[var(--form-bg)] shadow-[7px_7px_0px_0px_var(--form-shadow)]"
                        id="contact-form"
                    >
                        <div className="p-8 sm:p-10 space-y-7">
                            <div className="text-center">
                                <p className="font-label text-[10px] uppercase tracking-[0.2em] text-[var(--form-text)] opacity-70 mb-2">
                                    COMPOSE_TRANSMISSION
                                </p>
                                <h3 className="font-headline text-3xl font-black uppercase tracking-tight text-[var(--form-text)]">
                                    CONNECT
                                </h3>
                            </div>
                            {/* Name + Email row */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <Field label="Name" id="contact-name" error={errors.name}>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                                        className={inputClass}
                                        aria-invalid={!!errors.name}
                                        style={{ boxShadow: errors.name ? '0 0 0 2px #FF2222' : undefined }}
                                    />
                                </Field>
                                <Field label="Email" id="contact-email" error={errors.email}>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                                        className={inputClass}
                                        aria-invalid={!!errors.email}
                                        style={{ boxShadow: errors.email ? '0 0 0 2px #FF2222' : undefined }}
                                    />
                                </Field>
                            </div>

                            {/* Message */}
                            <Field label="Message" id="contact-message" error={errors.message}>
                                <textarea
                                    id="contact-message"
                                    rows={6}
                                    placeholder="Tell me what you want to build"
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
                                className="button contact-3d-btn"
                            >
                                <div className="button-top">
                                    {status === 'sending' ? (
                                        <>SENDING<span className="animate-pulse ml-1">...</span></>
                                    ) : (
                                        <span className="inline-flex items-center justify-center gap-2">
                                            SEND MESSAGE <Send size={16} />
                                        </span>
                                    )}
                                </div>
                                <div className="button-bottom"></div>
                                <div className="button-base"></div>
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
