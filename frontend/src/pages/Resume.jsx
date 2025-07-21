import React from 'react';
import { Download, ExternalLink, Eye, Share2, Printer } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';
import Button3D from '../components/UI/Button3D';
import { portfolioData } from '../mock/portfolioData';

const Resume = () => {
  const { personal } = portfolioData;

  const handleDownload = () => {
    // Download the actual resume file
    window.open(personal.resumeUrl, '_blank');
  };

  const handleView = () => {
    // Open the resume file in a new tab for viewing
    window.open(personal.resumeUrl, '_blank');
  };

  const handleShare = () => {
    // Mock share functionality
    if (navigator.share) {
      navigator.share({
        title: `${personal.name}'s Resume`,
        text: 'Check out my professional resume',
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Resume link copied to clipboard!');
    }
  };

  const handlePrint = () => {
    // Open the resume file and trigger print dialog
    const printWindow = window.open(personal.resumeUrl, '_blank');
    printWindow.onload = () => {
      printWindow.print();
    };
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Resume
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Download my professional resume to learn more about my experience, skills, and achievements in detail.
          </p>
        </div>

        {/* Resume Actions */}
        <GlassCard glow className="mb-16">
          <div className="text-center space-y-8">
            {/* Profile Summary */}
            <div className="space-y-4">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 flex items-center justify-center text-3xl font-bold text-black mb-4">
                PH
              </div>
              <h2 className="text-2xl font-bold text-white">Prajeeth&nbsp;H</h2>
              <p className="text-cyan-400 font-medium text-lg">{personal.title}</p>
              <p className="text-gray-400">{personal.location}</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 my-8">
              <div className="text-center p-4 rounded-lg bg-gray-800/30 border border-gray-700/50">
                <div className="text-2xl font-bold text-cyan-400 mb-1">8+</div>
                <div className="text-sm text-gray-300">Certifications</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-gray-800/30 border border-gray-700/50">
                <div className="text-2xl font-bold text-purple-400 mb-1">4+</div>
                <div className="text-sm text-gray-300">Projects</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-gray-800/30 border border-gray-700/50">
                <div className="text-2xl font-bold text-green-400 mb-1">1+</div>
                <div className="text-sm text-gray-300">Experience</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-gray-800/30 border border-gray-700/50">
                <div className="text-2xl font-bold text-yellow-400 mb-1">2024</div>
                <div className="text-sm text-gray-300">Started</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button3D size="lg" onClick={handleDownload}>
                <Download className="mr-2" size={20} />
                Download PDF
              </Button3D>
              
              <Button3D variant="outline" size="lg" onClick={handleView}>
                <Eye className="mr-2" size={20} />
                View Online
              </Button3D>
              
              <Button3D variant="secondary" size="lg" onClick={handleShare}>
                <Share2 className="mr-2" size={20} />
                Share
              </Button3D>

              <Button3D variant="outline" size="lg" onClick={handlePrint}>
                <Printer className="mr-2" size={20} />
                Print
              </Button3D>
            </div>
          </div>
        </GlassCard>

        {/* Resume Preview */}
        <GlassCard className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Resume Highlights
            </span>
          </h2>
          
          <div className="space-y-8">
            {/* Professional Summary */}
            <div>
              <h3 className="text-xl font-semibold text-cyan-400 mb-4 border-b border-gray-700 pb-2">
                Professional Summary
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {personal.about}
              </p>
            </div>

            {/* Key Skills */}
            <div>
              <h3 className="text-xl font-semibold text-purple-400 mb-4 border-b border-gray-700 pb-2">
                Core Competencies
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {['Python', 'C++', 'Machine Learning', 'Data Science', 'Web Development', 'Cloud Computing', 'AI/ML', 'Problem Solving'].map((skill) => (
                  <div key={skill} className="flex items-center space-x-2 p-3 rounded-lg bg-gray-800/30 border border-gray-700/50">
                    <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                    <span className="text-gray-300 text-sm">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Preview */}
            <div>
              <h3 className="text-xl font-semibold text-green-400 mb-4 border-b border-gray-700 pb-2">
                Education
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-lg font-medium text-white">B.Tech in Artificial Intelligence</h4>
                    <p className="text-cyan-400">St. Joseph's College of Engineering</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400">2024 - 2028</p>
                    <p className="text-gray-500 text-sm">Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Experience */}
            <div>
              <h3 className="text-xl font-semibold text-yellow-400 mb-4 border-b border-gray-700 pb-2">
                Experience
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-lg font-medium text-white">Internshala Student Partner</h4>
                    <p className="text-cyan-400">Internshala</p>
                    <p className="text-gray-300 text-sm mt-2">
                      Leading student engagement initiatives and promoting career development opportunities.
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400">Nov 2024 - Present</p>
                    <div className="px-2 py-1 bg-green-500/20 text-green-400 border border-green-400/30 rounded text-xs mt-1">
                      Current
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Contact Info */}
        <GlassCard>
          <h2 className="text-2xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Contact Information
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <a 
              href={`mailto:${personal.email}`}
              className="group text-center p-6 rounded-lg bg-gray-800/30 border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-300"
            >
              <div className="text-2xl mb-3">📧</div>
              <h4 className="font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors">Email</h4>
              <p className="text-gray-300 text-sm mt-2">{personal.email}</p>
            </a>
            
            <a 
              href={portfolioData.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group text-center p-6 rounded-lg bg-gray-800/30 border border-gray-700/50 hover:border-purple-400/50 transition-all duration-300"
            >
              <div className="text-2xl mb-3">💼</div>
              <h4 className="font-semibold text-purple-400 group-hover:text-purple-300 transition-colors">LinkedIn</h4>
              <p className="text-gray-300 text-sm mt-2">Professional Profile</p>
            </a>
            
            <a 
              href={portfolioData.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group text-center p-6 rounded-lg bg-gray-800/30 border border-gray-700/50 hover:border-green-400/50 transition-all duration-300"
            >
              <div className="text-2xl mb-3">💻</div>
              <h4 className="font-semibold text-green-400 group-hover:text-green-300 transition-colors">GitHub</h4>
              <p className="text-gray-300 text-sm mt-2">Code Portfolio</p>
            </a>
            
            <div className="text-center p-6 rounded-lg bg-gray-800/30 border border-gray-700/50">
              <div className="text-2xl mb-3">📍</div>
              <h4 className="font-semibold text-yellow-400">Location</h4>
              <p className="text-gray-300 text-sm mt-2">{personal.location}</p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Resume;