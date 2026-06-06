import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TerminalLoader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState('INITIALIZING_CORE_SYSTEMS');

    const bootSequence = [
        "LOADING_B.TECH_AIML_MODULES",
        "COMPILING_SKILL_MATRIX",
        "OPTIMIZING_NEURAL_LAYERS",
        "CONNECTING_TO_MAIN_GRID",
        "ALL_SYSTEMS_NOMINAL"
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(onComplete, 800);
                    return 100;
                }
                const next = prev + Math.random() * 15;
                
                // Update status message based on progress
                const statusIdx = Math.floor((next / 100) * bootSequence.length);
                if (bootSequence[statusIdx]) {
                    setStatus(bootSequence[statusIdx]);
                }
                
                return next > 100 ? 100 : next;
            });
        }, 200);
        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <motion.div
            className="fixed inset-0 z-[10000] bg-[#FDFBF7] flex items-center justify-center p-8"
            exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.6, ease: [0.77, 0, 0.175, 1] } }}
        >
            <div className="w-full max-w-3xl">
                <div className="soft-card p-16 sm:p-20 bg-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center text-center">
                    <div className="w-28 h-28 rounded-3xl bg-accent border-4 border-foreground flex items-center justify-center mb-12 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        <div className="w-14 h-14 border-4 border-white border-t-transparent rounded-full animate-spin" />
                    </div>
                    
                    <h2 className="font-heading font-black text-4xl sm:text-5xl mb-6 tracking-tighter">
                        {status}
                    </h2>
                    
                    <div className="w-full h-16 rounded-2xl border-4 border-foreground bg-background p-2 mb-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        <motion.div 
                            className="h-full bg-accent rounded-xl"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                        />
                    </div>
                    
                    <div className="font-mono text-xs sm:text-sm font-black opacity-30 uppercase tracking-[0.3em]">
                        DATA_LOAD_IN_PROGRESS // {Math.floor(progress)}%
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default TerminalLoader;
