import React from 'react';
import { Code, Database, Cloud, Terminal, GitBranch, Palette } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';
import { portfolioData } from '../mock/portfolioData';

const Skills = () => {
    const { skills } = portfolioData;

    const SkillBar = ({ skill }) => (
        <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
                <div className="flex items-center space-x-2">
                    <span className="text-2xl">{skill.icon}</span>
                    <span className="text-white font-medium">{skill.name}</span>
                </div>
                <span className="text-cyan-400 font-bold">{skill.level}%</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                >
                    <div className="h-full bg-gradient-to-r from-white/20 to-transparent rounded-full" />
                </div>
            </div>
        </div>
    );

    const toolCategories = [
        {
            title: "Development Tools",
            icon: Terminal,
            tools: skills.tools.slice(0, 2),
            color: "text-cyan-400"
        },
        {
            title: "Cloud Platforms",
            icon: Cloud,
            tools: skills.tools.slice(2, 4),
            color: "text-purple-400"
        },
        {
            title: "Other Tools",
            icon: Palette,
            tools: skills.tools.slice(4),
            color: "text-green-400"
        }
    ];

    return (
        <div className="min-h-screen py-20 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold mb-6">
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            Skills & Tools
                        </span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        A comprehensive overview of my technical expertise and the tools I use to bring ideas to life.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    {/* Technical Skills */}
                    <GlassCard glow className="space-y-6">
                        <div className="flex items-center space-x-3 mb-8">
                            <Code className="text-cyan-400" size={28} />
                            <h2 className="text-2xl font-bold text-white">Technical Skills</h2>
                        </div>

                        <div className="space-y-6">
                            {skills.technical.map((skill, index) => (
                                <SkillBar key={index} skill={skill} />
                            ))}
                        </div>
                    </GlassCard>

                    {/* Tools & Platforms */}
                    <div className="space-y-6">
                        {toolCategories.map((category, index) => (
                            <GlassCard key={index} hover className="space-y-4">
                                <div className="flex items-center space-x-3 mb-4">
                                    <category.icon className={category.color} size={24} />
                                    <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    {category.tools.map((tool, toolIndex) => (
                                        <div key={toolIndex} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-800/30 border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-300">
                                            <span className="text-2xl">{tool.icon}</span>
                                            <span className="text-gray-300 font-medium">{tool.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>
                        ))}
                    </div>
                </div>

                {/* Skill Categories */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    <GlassCard hover className="text-center">
                        <Code className="text-cyan-400 mx-auto mb-4" size={40} />
                        <h3 className="text-xl font-semibold text-cyan-400 mb-2">Programming</h3>
                        <p className="text-gray-400 text-sm">Python, C++, Java, SQL</p>
                    </GlassCard>

                    <GlassCard hover className="text-center">
                        <Database className="text-purple-400 mx-auto mb-4" size={40} />
                        <h3 className="text-xl font-semibold text-purple-400 mb-2">Data Science</h3>
                        <p className="text-gray-400 text-sm">AI/ML, Data Analysis</p>
                    </GlassCard>

                    <GlassCard hover className="text-center">
                        <Cloud className="text-green-400 mx-auto mb-4" size={40} />
                        <h3 className="text-xl font-semibold text-green-400 mb-2">Cloud</h3>
                        <p className="text-gray-400 text-sm">Azure, GCP, Cloud Computing</p>
                    </GlassCard>

                    <GlassCard hover className="text-center">
                        <GitBranch className="text-yellow-400 mx-auto mb-4" size={40} />
                        <h3 className="text-xl font-semibold text-yellow-400 mb-2">Development</h3>
                        <p className="text-gray-400 text-sm">Git, VS Code, Debugging</p>
                    </GlassCard>
                </div>

                {/* Learning Journey */}
                <GlassCard>
                    <h2 className="text-2xl font-bold text-center mb-8">
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            My Learning Journey
                        </span>
                    </h2>

                    <div className="relative">
                        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 to-purple-400"></div>

                        <div className="space-y-8 ml-12">
                            <div className="relative">
                                <div className="absolute -left-14 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 flex items-center justify-center">
                                    <span className="text-black font-bold text-sm">1</span>
                                </div>
                                <h3 className="text-lg font-semibold text-cyan-400 mb-2">Programming Fundamentals</h3>
                                <p className="text-gray-300 text-sm">Started with Python and C++, building strong programming foundations</p>
                            </div>

                            <div className="relative">
                                <div className="absolute -left-14 w-8 h-8 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center">
                                    <span className="text-black font-bold text-sm">2</span>
                                </div>
                                <h3 className="text-lg font-semibold text-purple-400 mb-2">Web Development</h3>
                                <p className="text-gray-300 text-sm">Expanded into HTML, CSS, and full-stack development</p>
                            </div>

                            <div className="relative">
                                <div className="absolute -left-14 w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-blue-400 flex items-center justify-center">
                                    <span className="text-black font-bold text-sm">3</span>
                                </div>
                                <h3 className="text-lg font-semibold text-green-400 mb-2">AI & Machine Learning</h3>
                                <p className="text-gray-300 text-sm">Deep diving into AI/ML concepts and practical applications</p>
                            </div>

                            <div className="relative">
                                <div className="absolute -left-14 w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 flex items-center justify-center">
                                    <span className="text-black font-bold text-sm">4</span>
                                </div>
                                <h3 className="text-lg font-semibold text-yellow-400 mb-2">Cloud & DevOps</h3>
                                <p className="text-gray-300 text-sm">Currently exploring cloud platforms and modern development practices</p>
                            </div>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};

export default Skills;