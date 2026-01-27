import React from 'react';
import { motion } from 'framer-motion';

const TechStackOrbit = () => {
    const icons = [
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
    ];

    return (
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 z-10" />

            {/* Center Core */}
            <div className="relative z-20 w-12 h-12 rounded-full bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.3)]">
                <div className="w-4 h-4 rounded-full bg-cyan-400 animate-pulse" />
            </div>

            {/* Orbiting Icons */}
            {icons.map((src, index) => {
                const angle = (index / icons.length) * 360;
                return (
                    <motion.div
                        key={index}
                        className="absolute w-full h-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                        <motion.div
                            className="absolute top-1/2 left-1/2 w-8 h-8 -ml-4 -mt-4 bg-gray-800/80 backdrop-blur-sm rounded-full p-1.5 border border-white/10 shadow-lg"
                            style={{
                                transform: `rotate(${angle}deg) translate(60px) rotate(-${angle}deg)`
                            }}
                            animate={{
                                transform: [
                                    `rotate(${angle}deg) translate(60px) rotate(-${angle}deg)`,
                                    `rotate(${angle + 360}deg) translate(60px) rotate(-${angle + 360}deg)`
                                ]
                            }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                            <img src={src} alt="tech" className="w-full h-full object-contain" />
                        </motion.div>
                    </motion.div>
                );
            })}

            {/* Orbital Rings */}
            <div className="absolute border border-white/5 rounded-full w-[120px] h-[120px]" />
            <div className="absolute border border-white/5 rounded-full w-[180px] h-[180px] opacity-50" />
        </div>
    );
};

export default TechStackOrbit;
