import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Mail, ArrowRight, Sparkles, Code, Brain, Cloud, Sun, Moon, Github, Globe } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import GlassCard from '../components/UI/GlassCard';
import Button3D from '../components/UI/Button3D';
import AnimatedText from '../components/UI/AnimatedText';
import TechStackOrbit from '../components/Shared/TechStackOrbit';
import ProjectFlipCard from '../components/Shared/ProjectFlipCard'; // Reuse for Featured Project
import { portfolioData } from '../mock/portfolioData';

// Staggered Text Component
const StaggeredText = ({ text, className = "" }) => {
    const words = text.split(" ");
    return (
        <div className={`overflow-hidden flex flex-wrap gap-x-3 gap-y-1 justify-center ${className}`}>
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    initial={{ y: 40, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: i * 0.1, ease: [0.2, 0.65, 0.3, 0.9] }}
                    viewport={{ once: true }}
                    className="inline-block"
                >
                    {word}
                </motion.span>
            ))}
        </div>
    );
};

const Home = () => {
    const { personal, projects } = portfolioData; // Get projects from data
    const featuredProject = projects[0]; // Use first project as featured
    const heroRef = useRef(null);
    const { scrollY } = useScroll();

    // Parallax & Opacity effects
    const opacityFade = useTransform(scrollY, [0, 300], [1, 0]);
    const heroY = useTransform(scrollY, [0, 500], [0, 150]);

    // Greeting Logic
    const [greeting, setGreeting] = useState({ text: 'Welcome', icon: <Sparkles size={16} /> });
    useEffect(() => {
        const updateGreeting = () => {
            const now = new Date();
            // Chennai Time (UTC+5:30)
            const chennaiTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
            const chennaiHour = chennaiTime.getHours();
            const timeString = chennaiTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

            let text = 'Good Morning';
            if (chennaiHour >= 12) text = 'Good Afternoon';
            if (chennaiHour >= 18) text = 'Good Evening';

            setGreeting({
                text: `${text} from Chennai! It's ${timeString}.`,
                icon: chennaiHour < 18 && chennaiHour > 6 ? <Sun size={14} className="text-yellow-400" /> : <Moon size={14} className="text-purple-400" />
            });
        };
        updateGreeting();
        const interval = setInterval(updateGreeting, 60000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen relative">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
                <motion.div
                    ref={heroRef}
                    style={{ opacity: opacityFade, y: heroY }}
                    className="max-w-4xl w-full mx-auto text-center z-10 flex flex-col items-center"
                >
                    {/* Status Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md mb-8 hover:bg-emerald-500/20 transition-colors cursor-default"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <span className="text-xs font-medium text-emerald-400 tracking-wider uppercase">Available for Internships</span>
                    </motion.div>

                    {/* Staggered Heading */}
                    <div className="mb-6">
                        <StaggeredText
                            text="Prajeeth H"
                            className="text-5xl sm:text-7xl md:text-8xl font-bold font-display tracking-tight text-white mb-2"
                        />
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                            className="text-2xl sm:text-3xl md:text-4xl font-semibold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                        >
                            AI/ML Engineer & Full Stack Dev
                        </motion.h2>
                    </div>

                    {/* Contextual Greeting */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                        className="flex items-center gap-2 text-sm text-gray-400 mb-8 font-mono bg-white/5 px-4 py-2 rounded-lg border border-white/5"
                    >
                        {greeting.icon}
                        <span>{greeting.text}</span>
                    </motion.div>

                    {/* Magnetic Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        className="flex flex-wrap justify-center gap-4"
                    >
                        <Button3D onClick={() => window.open(personal.resumeUrl, '_blank')}>
                            <Download size={18} className="mr-2" />
                            Download Resume
                        </Button3D>
                        <Link to="/contact">
                            <Button3D variant="outline">
                                <Mail size={18} className="mr-2" />
                                Contact Me
                            </Button3D>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Decorative Background Elements */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px] animate-pulse" />
                    <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] animate-pulse delay-1000" />
                </div>
            </section>

            {/* Bento Grid Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <motion.h3
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="text-2xl font-bold text-white mb-8 border-l-4 border-cyan-500 pl-4"
                >
                    Engineering & Innovation
                </motion.h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                    {/* Card 1: Featured Project (Large - 2 cols on md) */}
                    <div className="md:col-span-2 relative group row-span-2 md:row-span-1">
                        <GlassCard className="h-full p-0 overflow-hidden relative" hover>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 pointer-events-none" />

                            {/* Featured Project Content (Mock Visual) */}
                            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />

                            <div className="absolute bottom-6 left-6 z-20">
                                <div className="text-cyan-400 text-xs font-mono mb-2 uppercase tracking-widest">Featured Project</div>
                                <h4 className="text-3xl font-bold text-white mb-2">{featuredProject?.title || "Project Alpha"}</h4>
                                <p className="text-gray-300 max-w-md line-clamp-2">{featuredProject?.description || "A revolutionary AI application."}</p>
                            </div>

                            <div className="absolute top-6 right-6 z-20">
                                <Link to="/projects">
                                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors">
                                        <ArrowRight className="text-white" size={20} />
                                    </div>
                                </Link>
                            </div>
                        </GlassCard>
                    </div>

                    {/* Card 2: Live Status (Medium) */}
                    <div className="md:col-span-1">
                        <GlassCard className="h-full p-6 flex flex-col justify-between" hover>
                            <div>
                                <h4 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
                                    <Globe size={18} className="text-cyan-400" />
                                    Live Status
                                </h4>
                                <div className="text-xs text-gray-500 font-mono">Synced with GitHub & LeetCode</div>
                            </div>

                            <div className="space-y-4 font-mono text-sm">
                                <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
                                    <span className="text-gray-400">Streak</span>
                                    <span className="text-orange-400 font-bold flex items-center gap-1">
                                        12 <span className="animate-pulse">🔥</span>
                                    </span>
                                </div>
                                <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
                                    <span className="text-gray-400">Solved</span>
                                    <span className="text-yellow-400 font-bold">145+</span>
                                </div>
                            </div>
                        </GlassCard>
                    </div>

                    {/* Card 3: Tech Stack Orbit (Small) */}
                    <div className="md:col-span-1">
                        <GlassCard className="h-full p-0 flex items-center justify-center bg-black/50" hover>
                            <TechStackOrbit />
                        </GlassCard>
                    </div>

                    {/* Card 4: Quick Link */}
                    <Link to="/experience" className="md:col-span-2">
                        <GlassCard className="h-full p-6 flex items-center justify-between group" hover>
                            <div>
                                <div className="text-cyan-400 font-mono text-xs mb-1">CURRENTLY @ INTERNSHALA</div>
                                <h4 className="text-2xl font-bold text-white">View My Experience</h4>
                            </div>
                            <ArrowRight className="text-gray-400 group-hover:text-cyan-400 group-hover:translate-x-2 transition-all" size={32} />
                        </GlassCard>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;