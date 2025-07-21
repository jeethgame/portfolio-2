import React, { useState } from 'react';
import { Clock, Code, ExternalLink, Github, Star, Filter, Search } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';
import Button3D from '../components/UI/Button3D';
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

  const ProjectCard = ({ project }) => (
    <GlassCard hover glow className="group cursor-pointer h-full">
      <div className="relative overflow-hidden rounded-lg h-full flex flex-col">
        {/* Project Image Placeholder */}
        <div className="w-full h-48 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg mb-6 flex items-center justify-center relative overflow-hidden group-hover:from-cyan-900/20 group-hover:to-purple-900/20 transition-all duration-500">
          <div className="text-6xl opacity-50 group-hover:scale-110 transition-transform duration-500">
            💻
          </div>
          
          {/* Status Badge */}
          <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium border ${
            project.status === 'coming-soon' 
              ? 'bg-yellow-500/20 text-yellow-400 border-yellow-400/30' 
              : 'bg-blue-500/20 text-blue-400 border-blue-400/30'
          }`}>
            {project.status === 'coming-soon' ? 'Coming Soon' : 'To Be Lived'}
          </div>

          {/* Animated overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-all duration-700" />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
            {project.title}
          </h3>
          
          <p className="text-gray-400 text-sm mb-4 flex-1">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 text-xs font-medium bg-gray-800/50 border border-gray-600/50 rounded-full text-cyan-400 hover:border-cyan-400/50 transition-colors duration-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 mt-auto">
            <Button3D size="sm" variant="outline" className="flex-1" disabled>
              <Github size={16} className="mr-2" />
              Code
            </Button3D>
            <Button3D size="sm" variant="outline" className="flex-1" disabled>
              <ExternalLink size={16} className="mr-2" />
              Demo
            </Button3D>
          </div>
        </div>

        {/* Coming Soon Overlay */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="text-center">
            <Clock className="text-cyan-400 mx-auto mb-2" size={32} />
            <div className="text-cyan-400 font-semibold">
              {project.status === 'coming-soon' ? 'Coming Soon!' : 'To Be Lived!'}
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              My Projects
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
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
                className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
              />
            </div>
            <div className="flex space-x-2">
              <Button3D
                size="sm"
                variant={filter === 'all' ? 'primary' : 'outline'}
                onClick={() => setFilter('all')}
              >
                All
              </Button3D>
              <Button3D
                size="sm"
                variant={filter === 'coming-soon' ? 'primary' : 'outline'}
                onClick={() => setFilter('coming-soon')}
              >
                Coming Soon
              </Button3D>
              <Button3D
                size="sm"
                variant={filter === 'to-be-lived' ? 'primary' : 'outline'}
                onClick={() => setFilter('to-be-lived')}
              >
                To Be Lived
              </Button3D>
            </div>
          </div>
        </div>

        {/* Project Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <GlassCard hover className="text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">{projects.length}</div>
            <div className="text-gray-300">Total Projects</div>
          </GlassCard>
          
          <GlassCard hover className="text-center">
            <div className="text-3xl font-bold text-yellow-400 mb-2">
              {projects.filter(p => p.status === 'coming-soon').length}
            </div>
            <div className="text-gray-300">Coming Soon</div>
          </GlassCard>
          
          <GlassCard hover className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">
              {projects.filter(p => p.status === 'to-be-lived').length}
            </div>
            <div className="text-gray-300">To Be Lived</div>
          </GlassCard>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4 opacity-50">🔍</div>
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No projects found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Future Plans */}
        <GlassCard>
          <h2 className="text-2xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              What's Coming Next
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-cyan-400/20 to-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
                <span className="text-2xl">🧠</span>
              </div>
              <h4 className="text-lg font-semibold text-cyan-400">AI/ML Projects</h4>
              <p className="text-gray-300 text-sm">
                Advanced machine learning models and AI applications for real-world problem solving.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-purple-400/20 to-purple-400/10 border border-purple-400/30 flex items-center justify-center">
                <span className="text-2xl">🌐</span>
              </div>
              <h4 className="text-lg font-semibold text-purple-400">Web Applications</h4>
              <p className="text-gray-300 text-sm">
                Full-stack applications with modern frameworks and cutting-edge technologies.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-green-400/20 to-green-400/10 border border-green-400/30 flex items-center justify-center">
                <span className="text-2xl">📱</span>
              </div>
              <h4 className="text-lg font-semibold text-green-400">Mobile Apps</h4>
              <p className="text-gray-300 text-sm">
                Cross-platform mobile applications with intuitive user experiences.
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Projects;