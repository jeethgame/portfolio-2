import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Code, Flame, Activity } from 'lucide-react';
import { portfolioData } from '../../mock/portfolioData';

const LiveStatus = () => {
    const { socialLinks } = portfolioData;
    const [githubStreak, setGithubStreak] = useState(0);
    const [leetcodeSolved, setLeetcodeSolved] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            await new Promise(resolve => setTimeout(resolve, 1500));
            setGithubStreak(12);
            setLeetcodeSolved(145);
        };
        fetchData();
    }, []);

    return (
        <div className="fixed bottom-32 right-8 z-40 hidden lg:flex flex-col gap-4 items-end pointer-events-none">
            {/* Availability Badge */}
            <div className="pointer-events-auto soft-card px-4 py-2 bg-white flex items-center gap-3 border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-full">
                <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-widest text-foreground">
                    READY_FOR_HIRE
                </span>
            </div>

            {/* GitHub Capsule */}
            <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto soft-card px-5 py-3 bg-white flex items-center gap-4 border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-4px] transition-transform rounded-2xl group"
            >
                <div className="text-right">
                    <div className="text-[9px] font-mono font-black opacity-30 leading-none mb-1 uppercase">GITHUB_STREAK</div>
                    <div className="text-sm font-black flex items-center justify-end gap-1">
                        {githubStreak > 0 ? githubStreak : '--'} DAYS
                        <Flame size={14} className="text-orange-500" />
                    </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-foreground text-background flex items-center justify-center border-2 border-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)] group-hover:bg-accent transition-colors">
                    <Github size={20} />
                </div>
            </a>

            {/* LeetCode Capsule */}
            <a
                href={socialLinks.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto soft-card px-5 py-3 bg-white flex items-center gap-4 border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-4px] transition-transform rounded-2xl group"
            >
                <div className="text-right">
                    <div className="text-[9px] font-mono font-black opacity-30 leading-none mb-1 uppercase">ALGO_SOLVED</div>
                    <div className="text-sm font-black flex items-center justify-end gap-1">
                        {leetcodeSolved > 0 ? leetcodeSolved : '--'} UNITS
                        <Activity size={14} className="text-accent" />
                    </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-foreground text-background flex items-center justify-center border-2 border-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)] group-hover:bg-accent transition-colors">
                    <Code size={20} />
                </div>
            </a>
        </div>
    );
};

export default LiveStatus;
