import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TerminalLoader = ({ onComplete }) => {
    const [lines, setLines] = useState([]);

    const bootSequence = [
        "> BOOTING_KERNEL_V4.0...",
        "> LOADING_B.TECH_AIML_MODULES...",
        "> COMPILING_SKILLS [PYTHON, TENSORFLOW, REACT]...",
        "> OPTIMIZING_NEURAL_PATHWAYS...",
        "> SYSTEM_READY_FOR_INTERACTION"
    ];

    useEffect(() => {
        let delay = 0;
        bootSequence.forEach((line, index) => {
            delay += Math.random() * 500 + 300;
            setTimeout(() => {
                setLines(prev => [...prev, line]);
                if (index === bootSequence.length - 1) {
                    setTimeout(onComplete, 800);
                }
            }, delay);
        });
    }, []);

    return (
        <motion.div
            className="fixed inset-0 z-50 bg-black flex items-center justify-center font-mono text-green-500 p-8"
            exit={{ opacity: 0, y: -20, transition: { duration: 0.5 } }}
        >
            <div className="w-full max-w-lg">
                {lines.map((line, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="mb-2"
                    >
                        {line}
                    </motion.div>
                ))}
                <motion.div
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block w-2 h-4 bg-green-500 ml-1"
                />
            </div>
        </motion.div>
    );
};

export default TerminalLoader;
