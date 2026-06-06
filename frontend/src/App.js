import React, { useState, useEffect } from "react";
import "./index.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Layout from "./components/Layout/Layout";
import SparkleCursor from "./components/UI/SparkleCursor";

// Pages
import Home    from "./pages/Home";
import About   from "./pages/About";
import Skills  from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

/* ── Page-transition wrapper ─────────────────────────────── */
const PageTransition = ({ children }) => (
    <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
        {children}
    </motion.div>
);

/* ── Route renderer with AnimatePresence ─────────────────── */
const AnimatedRoutes = () => {
    const location = useLocation();
    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/"         element={<PageTransition><Home     /></PageTransition>} />
                <Route path="/about"    element={<PageTransition><About    /></PageTransition>} />
                <Route path="/skills"   element={<PageTransition><Skills   /></PageTransition>} />
                <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
                <Route path="/contact"  element={<PageTransition><Contact  /></PageTransition>} />
            </Routes>
        </AnimatePresence>
    );
};

const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, [pathname]);

    return null;
};

/* ── Terminal boot loader ────────────────────────────────── */
const BOOT_LINES = [
    'PRAJEETH.SYS — BOOT SEQUENCE',
    '> Mounting kernel modules...',
    '> Loading AI/ML stack...',
    '> Initialising UI subsystem...',
    '> All systems nominal.',
    'ACCESS GRANTED',
];

const BootLoader = ({ onComplete }) => {
    const [lineIdx, setLineIdx] = useState(0);
    const [done, setDone] = useState(false);

    useEffect(() => {
        if (lineIdx < BOOT_LINES.length) {
            const t = setTimeout(() => setLineIdx(i => i + 1), lineIdx === 0 ? 300 : 280);
            return () => clearTimeout(t);
        } else {
            const t = setTimeout(() => { setDone(true); setTimeout(onComplete, 400); }, 350);
            return () => clearTimeout(t);
        }
    }, [lineIdx]);

    return (
        <motion.div
            className="fixed inset-0 z-[9999] flex flex-col items-start justify-center px-8 sm:px-20"
            style={{ backgroundColor: '#111111' }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
        >
            {/* Top metadata */}
            <div 
                className="absolute top-6 left-6 font-label text-[9px] uppercase tracking-widest"
                style={{ color: 'rgba(253, 251, 247, 0.25)' }}
            >
                PJ.SYS // v2.6.0
            </div>
            <div 
                className="absolute top-6 right-6 font-label text-[9px] uppercase tracking-widest"
                style={{ color: 'rgba(253, 251, 247, 0.25)' }}
            >
                {new Date().toLocaleTimeString('en-IN', { hour12: false })} IST
            </div>

            <div className="space-y-2 max-w-xl">
                {BOOT_LINES.slice(0, lineIdx).map((line, i) => (
                    <motion.p
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`font-body text-sm ${
                            i === 0
                                ? 'font-bold text-base'
                                : i === BOOT_LINES.length - 1
                                    ? 'font-headline text-xl font-black uppercase tracking-tight'
                                    : ''
                        }`}
                        style={{
                            color: i === BOOT_LINES.length - 1 
                                ? '#00FF41' 
                                : i === 0 
                                    ? '#FDFBF7' 
                                    : 'rgba(253, 251, 247, 0.65)'
                        }}
                    >
                        {line}
                        {i === lineIdx - 1 && i < BOOT_LINES.length - 1 && (
                            <span className="cursor-blink" />
                        )}
                    </motion.p>
                ))}
            </div>

            {/* Progress bar */}
            <div className="absolute bottom-12 left-8 right-8">
                <div 
                    className="metric-bar"
                    style={{ 
                        height: '4px',
                        backgroundColor: 'rgba(253, 251, 247, 0.05)',
                        borderColor: 'rgba(253, 251, 247, 0.2)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    <motion.div
                        className="metric-bar-fill"
                        style={{ background: '#00FF41', height: '100%' }}
                        animate={{ width: `${(lineIdx / BOOT_LINES.length) * 100}%` }}
                        transition={{ duration: 0.25 }}
                    />
                </div>
                <p 
                    className="font-label text-[9px] uppercase tracking-widest mt-2"
                    style={{ color: 'rgba(253, 251, 247, 0.25)' }}
                >
                    {Math.round((lineIdx / BOOT_LINES.length) * 100)}% LOADED
                </p>
            </div>
        </motion.div>
    );
};

/* ─── Root App ───────────────────────────────────────────── */
function App() {
    const [booting, setBooting] = useState(true);

    return (
        <div className="App relative min-h-screen">
            <AnimatePresence>
                {booting && <BootLoader key="boot" onComplete={() => setBooting(false)} />}
            </AnimatePresence>

            {!booting && (
                <BrowserRouter>
                    <ScrollToTop />
                    <SparkleCursor />
                    <Layout>
                        <AnimatedRoutes />
                    </Layout>
                </BrowserRouter>
            )}
        </div>
    );
}

export default App;
