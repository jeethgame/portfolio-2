import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Code, Flame, Activity } from 'lucide-react';
import { portfolioData } from '../../mock/portfolioData';

const LiveStatus = () => {
    const { socialLinks } = portfolioData;
    const [githubStreak, setGithubStreak] = useState(0);
    const [leetcodeSolved, setLeetcodeSolved] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    // Simulate fetching live data
    useEffect(() => {
        // In a real app, you'd fetch this from via API routes
        const fetchData = async () => {
            // Simulating network delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            setGithubStreak(12); // Mock data
            setLeetcodeSolved(145); // Mock data
        };
        fetchData();
    }, []);

    return (
        <motion.div
            className="fixed bottom-6 right-6 z-40 hidden lg:flex flex-col gap-3 items-end"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2 }}
        >
            <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full mb-1">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-semibold text-emerald-400 tracking-wide uppercase">Available for Internships</span>
            </div>

            <motion.a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-obsidian/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full hover:border-white/20 transition-colors group cursor-pointer"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
            >
                <div className="text-right">
                    <div className="text-[10px] text-gray-400 font-mono">CURRENT STREAK</div>
                    <div className="text-sm font-bold text-white flex items-center justify-end gap-1">
                        {githubStreak > 0 ? githubStreak : <span className="animate-pulse">--</span>} days
                        <Flame size={14} className="text-orange-500" fill="currentColor" />
                    </div>
                </div>
                <div className="relative">
                    <Github size={24} className="text-white" />
                    <span className="absolute -top-1 -right-1 flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                </div>
            </motion.a>

            <motion.a
                href={socialLinks.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-obsidian/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full hover:border-white/20 transition-colors group cursor-pointer"
            >
                <div className="text-right">
                    <div className="text-[10px] text-gray-400 font-mono">PROBLEMS SOLVED</div>
                    <div className="text-sm font-bold text-white flex items-center justify-end gap-1">
                        {leetcodeSolved > 0 ? leetcodeSolved : <span className="animate-pulse">--</span>}
                        <Activity size={14} className="text-yellow-500" />
                    </div>
                </div>
                <div className="p-1 bg-[#FFA116]/10 rounded-md">
                    <Code size={20} className="text-[#FFA116]" />
                </div>
            </motion.a>
        </motion.div>
    );
};

export default LiveStatus;
