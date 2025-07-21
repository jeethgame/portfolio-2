import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, Target, Star } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';
import { portfolioData } from '../mock/portfolioData';

const Education = () => {
  const { education } = portfolioData;

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Education
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            My academic journey in pursuing excellence in Artificial Intelligence and building a strong foundation for innovation.
          </p>
        </div>

        {/* Current Education */}
        <div className="mb-16">
          <GlassCard glow className="relative overflow-hidden">
            {/* Current Badge */}
            <div className="absolute top-4 right-4">
              <div className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-400/30 rounded-full text-xs font-medium flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                Currently Pursuing
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-8">
              {/* Institution Logo Placeholder */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 flex items-center justify-center text-2xl font-bold text-black mb-6 lg:mb-0 mx-auto lg:mx-0 flex-shrink-0">
                SJCE
              </div>

              {/* Content */}
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{education.degree}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-gray-400 mb-4">
                    <div className="flex items-center space-x-2 mb-2 sm:mb-0">
                      <GraduationCap size={16} />
                      <span className="font-medium text-cyan-400">{education.institution}</span>
                    </div>
                    <div className="flex items-center space-x-2 mb-2 sm:mb-0">
                      <Calendar size={16} />
                      <span>{education.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin size={16} />
                      <span>{education.location}</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed">
                  Pursuing a comprehensive program in Artificial Intelligence with focus on machine learning, 
                  deep learning, neural networks, and their practical applications in solving real-world problems.
                </p>

                {/* Academic Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div className="space-y-2">
                    <h4 className="text-lg font-semibold text-purple-400">Core Subjects</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
                        <span>Machine Learning & Deep Learning</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 flex-shrink-0"></div>
                        <span>Data Structures & Algorithms</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2 flex-shrink-0"></div>
                        <span>Computer Vision & NLP</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2 flex-shrink-0"></div>
                        <span>Database Management Systems</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-lg font-semibold text-green-400">Focus Areas</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
                        <span>Neural Networks & AI Ethics</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 flex-shrink-0"></div>
                        <span>Software Engineering Principles</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2 flex-shrink-0"></div>
                        <span>Cloud Computing & DevOps</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2 flex-shrink-0"></div>
                        <span>Research Methodologies</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Academic Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <GlassCard hover className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-cyan-400/20 to-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
              <BookOpen className="text-cyan-400" size={28} />
            </div>
            <h3 className="text-lg font-semibold text-cyan-400 mb-2">Academic Excellence</h3>
            <p className="text-gray-300 text-sm">Maintaining strong academic performance throughout the program</p>
          </GlassCard>
          
          <GlassCard hover className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-400/20 to-purple-400/10 border border-purple-400/30 flex items-center justify-center">
              <Award className="text-purple-400" size={28} />
            </div>
            <h3 className="text-lg font-semibold text-purple-400 mb-2">Certifications</h3>
            <p className="text-gray-300 text-sm">8+ professional certifications completed alongside academics</p>
          </GlassCard>
          
          <GlassCard hover className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-400/20 to-green-400/10 border border-green-400/30 flex items-center justify-center">
              <Target className="text-green-400" size={28} />
            </div>
            <h3 className="text-lg font-semibold text-green-400 mb-2">Practical Learning</h3>
            <p className="text-gray-300 text-sm">Active in competitive programming and hands-on projects</p>
          </GlassCard>
        </div>

        {/* Academic Timeline */}
        <GlassCard className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Academic Journey Timeline
            </span>
          </h2>
          
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 to-purple-400"></div>
            
            <div className="space-y-8 ml-12">
              <div className="relative">
                <div className="absolute -left-14 w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-blue-400 flex items-center justify-center">
                  <span className="text-black font-bold text-sm">1</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <h3 className="text-lg font-semibold text-green-400">2024 - First Year</h3>
                    <div className="px-2 py-1 bg-green-500/20 text-green-400 border border-green-400/30 rounded text-xs">Current</div>
                  </div>
                  <p className="text-gray-300 text-sm">Foundation in AI concepts, programming fundamentals, and mathematical foundations</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="px-2 py-1 text-xs bg-gray-800/50 border border-gray-600/50 rounded text-cyan-400">Python Programming</span>
                    <span className="px-2 py-1 text-xs bg-gray-800/50 border border-gray-600/50 rounded text-purple-400">Data Structures</span>
                    <span className="px-2 py-1 text-xs bg-gray-800/50 border border-gray-600/50 rounded text-green-400">Mathematics for AI</span>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -left-14 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 flex items-center justify-center">
                  <span className="text-black font-bold text-sm">2</span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-cyan-400">2025 - Second Year</h3>
                  <p className="text-gray-300 text-sm">Advanced programming concepts, machine learning fundamentals, and web development</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="px-2 py-1 text-xs bg-gray-800/50 border border-gray-600/50 rounded text-cyan-400">Machine Learning</span>
                    <span className="px-2 py-1 text-xs bg-gray-800/50 border border-gray-600/50 rounded text-purple-400">Web Development</span>
                    <span className="px-2 py-1 text-xs bg-gray-800/50 border border-gray-600/50 rounded text-green-400">Algorithms</span>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -left-14 w-8 h-8 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center">
                  <span className="text-black font-bold text-sm">3</span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-purple-400">2026 - Third Year</h3>
                  <p className="text-gray-300 text-sm">Deep learning, neural networks, and specialized AI applications</p>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -left-14 w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 flex items-center justify-center">
                  <span className="text-black font-bold text-sm">4</span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-yellow-400">2027-2028 - Final Year</h3>
                  <p className="text-gray-300 text-sm">Capstone projects, internships, and research in cutting-edge AI technologies</p>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Extracurricular Activities */}
        <GlassCard>
          <h2 className="text-2xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Beyond Academics
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-r from-cyan-400/20 to-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
                <span className="text-cyan-400 text-xl">🏆</span>
              </div>
              <h4 className="font-semibold text-cyan-400">Competitive Programming</h4>
              <p className="text-gray-300 text-sm">Active on LeetCode, HackerRank, SkillRack</p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-r from-purple-400/20 to-purple-400/10 border border-purple-400/30 flex items-center justify-center">
                <Star className="text-purple-400" size={24} />
              </div>
              <h4 className="font-semibold text-purple-400">Leadership</h4>
              <p className="text-gray-300 text-sm">Internshala Student Partner</p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-r from-green-400/20 to-green-400/10 border border-green-400/30 flex items-center justify-center">
                <span className="text-green-400 text-xl">📚</span>
              </div>
              <h4 className="font-semibold text-green-400">Continuous Learning</h4>
              <p className="text-gray-300 text-sm">Online courses and certifications</p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-r from-yellow-400/20 to-yellow-400/10 border border-yellow-400/30 flex items-center justify-center">
                <span className="text-yellow-400 text-xl">🔬</span>
              </div>
              <h4 className="font-semibold text-yellow-400">Research Interest</h4>
              <p className="text-gray-300 text-sm">AI applications and innovation</p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Education;