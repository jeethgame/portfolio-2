import React from 'react';
import { Briefcase, Calendar, MapPin, ExternalLink, Star, TrendingUp } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';
import Button3D from '../components/UI/Button3D';
import { portfolioData } from '../mock/portfolioData';

const Experience = () => {
  const { experience, personal } = portfolioData;

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            My professional journey and the experiences that have shaped my career in technology and innovation.
          </p>
        </div>

        {/* Current Experience */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-cyan-400 mb-8 text-center">Current Role</h2>
          {experience.map((exp, index) => (
            <GlassCard key={exp.id} glow className="relative overflow-hidden">
              {/* Current Badge */}
              {exp.current && (
                <div className="absolute top-4 right-4">
                  <div className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-400/30 rounded-full text-xs font-medium flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                    Currently Active
                  </div>
                </div>
              )}

              <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-8">
                {/* Company Logo Placeholder */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 flex items-center justify-center text-3xl font-bold text-black mb-6 lg:mb-0 mx-auto lg:mx-0 flex-shrink-0">
                  I
                </div>

                {/* Content */}
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-gray-400 mb-4">
                      <div className="flex items-center space-x-2 mb-2 sm:mb-0">
                        <Briefcase size={16} />
                        <span className="font-medium text-cyan-400">{exp.company}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar size={16} />
                        <span>{exp.duration}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-300 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Key Achievements */}
                  <div className="space-y-3">
                    <h4 className="text-lg font-semibold text-purple-400">Key Responsibilities & Achievements</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-start space-x-3">
                        <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
                        <span>Leading student engagement initiatives across multiple campuses</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="w-2 h-2 rounded-full bg-purple-400 mt-2 flex-shrink-0"></div>
                        <span>Promoting career development opportunities to fellow students</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="w-2 h-2 rounded-full bg-green-400 mt-2 flex-shrink-0"></div>
                        <span>Building a network of aspiring professionals and industry connections</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0"></div>
                        <span>Organizing workshops and training sessions for skill development</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Future Opportunities */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-purple-400 mb-8 text-center">Future Opportunities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <GlassCard hover className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-cyan-400/20 to-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
                <span className="text-2xl">🏢</span>
              </div>
              <h3 className="text-lg font-semibold text-cyan-400 mb-3">Tech Internships</h3>
              <p className="text-gray-300 text-sm mb-4">
                Seeking opportunities to gain hands-on experience in AI/ML development and software engineering.
              </p>
              <div className="text-xs text-gray-400">Available Summer 2025</div>
            </GlassCard>

            <GlassCard hover className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-400/20 to-purple-400/10 border border-purple-400/30 flex items-center justify-center">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-lg font-semibold text-purple-400 mb-3">Startup Collaborations</h3>
              <p className="text-gray-300 text-sm mb-4">
                Open to collaborating with startups on innovative AI projects and emerging technologies.
              </p>
              <div className="text-xs text-gray-400">Flexible Timeline</div>
            </GlassCard>

            <GlassCard hover className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-400/20 to-green-400/10 border border-green-400/30 flex items-center justify-center">
                <span className="text-2xl">🎓</span>
              </div>
              <h3 className="text-lg font-semibold text-green-400 mb-3">Research Projects</h3>
              <p className="text-gray-300 text-sm mb-4">
                Interested in participating in research projects related to AI, machine learning, and data science.
              </p>
              <div className="text-xs text-gray-400">Academic Year 2025</div>
            </GlassCard>
          </div>
        </div>

        {/* Skills Developed */}
        <div className="mb-16">
          <GlassCard>
            <h2 className="text-2xl font-bold text-center mb-8">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Skills Developed Through Experience
              </span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-r from-cyan-400/20 to-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
                  <TrendingUp className="text-cyan-400" size={24} />
                </div>
                <h4 className="font-semibold text-cyan-400">Leadership</h4>
                <p className="text-gray-300 text-sm">Leading teams and initiatives</p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-r from-purple-400/20 to-purple-400/10 border border-purple-400/30 flex items-center justify-center">
                  <span className="text-purple-400 text-xl">💬</span>
                </div>
                <h4 className="font-semibold text-purple-400">Communication</h4>
                <p className="text-gray-300 text-sm">Public speaking and presentations</p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-r from-green-400/20 to-green-400/10 border border-green-400/30 flex items-center justify-center">
                  <span className="text-green-400 text-xl">🤝</span>
                </div>
                <h4 className="font-semibold text-green-400">Networking</h4>
                <p className="text-gray-300 text-sm">Building professional relationships</p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-r from-yellow-400/20 to-yellow-400/10 border border-yellow-400/30 flex items-center justify-center">
                  <span className="text-yellow-400 text-xl">📊</span>
                </div>
                <h4 className="font-semibold text-yellow-400">Project Management</h4>
                <p className="text-gray-300 text-sm">Organizing and executing events</p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Call to Action */}
        <GlassCard className="text-center">
          <h2 className="text-2xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Let's Work Together
            </span>
          </h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            I'm always looking for new opportunities to learn, grow, and contribute to meaningful projects. 
            If you have an exciting opportunity or want to collaborate, let's connect!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button3D onClick={() => window.open(personal.resumeUrl, '_blank')}>
              <ExternalLink size={16} className="mr-2" />
              View My Resume
            </Button3D>
            <Button3D variant="outline">
              <span className="mr-2">💼</span>
              Available for Opportunities
            </Button3D>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Experience;