import React, { useState } from 'react';
import { Search } from 'lucide-react';
import GlassCard from '../components/Shared/GlassCard';
import BentoGrid from '../components/Shared/BentoGrid'; // Corrected import path
import { portfolioData } from '../mock/portfolioData';

const Projects = () => {
    const { projects } = portfolioData;
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProjects = projects.filter(project => {
        const matchesFilter = filter === 'all' || project.status === filter;
        const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="min-h-screen py-20">
            <div className="max-w-7xl mx-auto">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-heading font-bold mb-6 text-white">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
                            My Projects
                        </span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8 font-sans">
                        A showcase of innovative projects I'm working on. Each project represents my passion for solving real-world problems through technology.
                    </p>

                    {/* Search and Filter */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
                        <div className="relative flex-1 w-full">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search projects..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 font-sans"
                            />
                        </div>
                        <div className="flex space-x-2">
                            {/* Simple toggle buttons using standard Tailwind for now to match new theme */}
                            {['all', 'coming-soon', 'to-be-lived'].map((stat) => (
                                <button
                                    key={stat}
                                    onClick={() => setFilter(stat)}
                                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${filter === stat
                                            ? 'bg-electric-indigo text-white'
                                            : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                        }`}
                                >
                                    {stat.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Project Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    <GlassCard hoverEffect={true} className="text-center p-6 bg-white/5">
                        <div className="text-3xl font-bold text-cyan-400 mb-2 font-heading">{projects.length}</div>
                        <div className="text-gray-300 font-sans">Total Projects</div>
                    </GlassCard>

                    <GlassCard hoverEffect={true} className="text-center p-6 bg-white/5">
                        <div className="text-3xl font-bold text-yellow-400 mb-2 font-heading">
                            {projects.filter(p => p.status === 'coming-soon').length}
                        </div>
                        <div className="text-gray-300 font-sans">Coming Soon</div>
                    </GlassCard>

                    <GlassCard hoverEffect={true} className="text-center p-6 bg-white/5">
                        <div className="text-3xl font-bold text-blue-400 mb-2 font-heading">
                            {projects.filter(p => p.status === 'to-be-lived').length}
                        </div>
                        <div className="text-gray-300 font-sans">To Be Lived</div>
                    </GlassCard>
                </div>

                {/* Projects Grid using BentoGrid */}
                <BentoGrid projects={filteredProjects} />

                {/* No Results */}
                {filteredProjects.length === 0 && (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4 opacity-50">🔍</div>
                        <h3 className="text-xl font-semibold text-gray-400 mb-2 font-heading">No projects found</h3>
                        <p className="text-gray-500 font-sans">Try adjusting your search or filter criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Projects;