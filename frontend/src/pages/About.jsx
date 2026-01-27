import React from 'react';
import { MapPin, Calendar, Award, Target } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';
import { portfolioData } from '../mock/portfolioData';

const About = () => {
    const { personal } = portfolioData;

    return (
        <div className="min-h-screen py-20 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold mb-6">
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            About Me
                        </span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Passionate about pushing the boundaries of what's possible with artificial intelligence and machine learning.
                    </p>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    {/* Profile Section */}
                    <GlassCard glow className="space-y-6">
                        <div className="text-center mb-8">
                            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 p-1">
                                <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-6xl">
                                    🚀
                                </div>
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-2">Prajeeth&nbsp;H</h2>
                            <p className="text-cyan-400 font-medium">{personal.title}</p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center space-x-3">
                                <MapPin className="text-cyan-400" size={20} />
                                <span className="text-gray-300">{personal.location}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Calendar className="text-purple-400" size={20} />
                                <span className="text-gray-300">B.Tech AI Student (2024-2028)</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Award className="text-green-400" size={20} />
                                <span className="text-gray-300">Internshala Student Partner</span>
                            </div>
                        </div>
                    </GlassCard>

                    {/* Bio Section */}
                    <GlassCard className="space-y-6">
                        <h3 className="text-2xl font-bold text-cyan-400 mb-4">My Journey</h3>
                        <p className="text-gray-300 leading-relaxed">
                            {personal.about}
                        </p>

                        <div className="mt-8">
                            <h4 className="text-lg font-semibold text-purple-400 mb-4">What Drives Me</h4>
                            <ul className="space-y-3 text-gray-300">
                                <li className="flex items-start space-x-3">
                                    <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
                                    <span>Exploring cutting-edge AI and machine learning technologies</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <div className="w-2 h-2 rounded-full bg-purple-400 mt-2 flex-shrink-0"></div>
                                    <span>Solving complex problems through innovative programming solutions</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <div className="w-2 h-2 rounded-full bg-green-400 mt-2 flex-shrink-0"></div>
                                    <span>Continuous learning and skill development in emerging technologies</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0"></div>
                                    <span>Building impactful applications that make a difference</span>
                                </li>
                            </ul>
                        </div>
                    </GlassCard>
                </div>

                {/* Goals Section */}
                <GlassCard className="mb-16">
                    <h3 className="text-2xl font-bold text-center mb-8">
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            My Goals & Vision
                        </span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-cyan-400/20 to-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
                                <Target className="text-cyan-400" size={28} />
                            </div>
                            <h4 className="text-lg font-semibold text-cyan-400">Short Term</h4>
                            <p className="text-gray-300 text-sm">
                                Complete B.Tech with excellence, gain practical experience through internships, and build a strong foundation in AI/ML.
                            </p>
                        </div>

                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-purple-400/20 to-purple-400/10 border border-purple-400/30 flex items-center justify-center">
                                <Award className="text-purple-400" size={28} />
                            </div>
                            <h4 className="text-lg font-semibold text-purple-400">Medium Term</h4>
                            <p className="text-gray-300 text-sm">
                                Secure a position at a leading tech company, contribute to innovative AI projects, and develop expertise in specialized domains.
                            </p>
                        </div>

                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-green-400/20 to-green-400/10 border border-green-400/30 flex items-center justify-center">
                                <div className="text-green-400 text-2xl">🌟</div>
                            </div>
                            <h4 className="text-lg font-semibold text-green-400">Long Term</h4>
                            <p className="text-gray-300 text-sm">
                                Lead groundbreaking AI research, mentor the next generation of developers, and create solutions that positively impact society.
                            </p>
                        </div>
                    </div>
                </GlassCard>

                {/* Fun Facts */}
                <GlassCard>
                    <h3 className="text-2xl font-bold text-center mb-8">
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            Fun Facts About Me
                        </span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="text-center p-4 rounded-lg bg-gray-800/30 border border-gray-700/50">
                            <div className="text-2xl mb-2">🧠</div>
                            <div className="text-sm text-gray-300">Love solving algorithmic puzzles</div>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-gray-800/30 border border-gray-700/50">
                            <div className="text-2xl mb-2">📚</div>
                            <div className="text-sm text-gray-300">Always reading tech blogs</div>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-gray-800/30 border border-gray-700/50">
                            <div className="text-2xl mb-2">🎯</div>
                            <div className="text-sm text-gray-300">Competitive programmer</div>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-gray-800/30 border border-gray-700/50">
                            <div className="text-2xl mb-2">🚀</div>
                            <div className="text-sm text-gray-300">Future-focused mindset</div>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};

export default About;