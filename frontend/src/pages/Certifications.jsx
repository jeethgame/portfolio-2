import React, { useState } from 'react';
import { Award, Calendar, ExternalLink, Grid3X3, List, Star } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';
import Button3D from '../components/UI/Button3D';
import { portfolioData } from '../mock/portfolioData';

const Certifications = () => {
  const { certifications } = portfolioData;
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'carousel'

  const CertificationCard = ({ cert, className }) => (
    <GlassCard 
      key={cert.id} 
      hover 
      glow 
      className={`group cursor-pointer ${className}`}
    >
      <div className="relative overflow-hidden rounded-lg">
        {/* Badge/Icon */}
        <div className="text-center mb-6">
          <div 
            className="w-20 h-20 mx-auto rounded-full border-2 flex items-center justify-center text-4xl mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12"
            style={{ borderColor: cert.color, boxShadow: `0 0 20px ${cert.color}40` }}
          >
            <span className="drop-shadow-lg">{cert.icon}</span>
          </div>
          
          {/* Glow effect */}
          <div 
            className="absolute top-4 left-1/2 transform -translate-x-1/2 w-20 h-20 rounded-full opacity-0 group-hover:opacity-30 transition-all duration-500 blur-xl"
            style={{ backgroundColor: cert.color }}
          />
        </div>

        {/* Content */}
        <div className="text-center space-y-3">
          <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
            {cert.title}
          </h3>
          
          <div className="flex items-center justify-center space-x-2 text-sm">
            <Award className="text-gray-400" size={16} />
            <span className="text-gray-400">{cert.issuer}</span>
          </div>
          
          <div className="flex items-center justify-center space-x-2 text-sm">
            <Calendar className="text-gray-400" size={16} />
            <span className="text-gray-400">{cert.date}</span>
            {cert.verified && (
              <div className="flex items-center space-x-1">
                <Star className="text-yellow-400" size={14} fill="currentColor" />
                <span className="text-yellow-400 text-xs font-medium">Verified</span>
              </div>
            )}
          </div>

          {/* Hover overlay */}
          <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 mt-4">
            <Button3D 
              size="sm" 
              className="w-full"
              onClick={() => cert.url && window.open(cert.url, '_blank')}
            >
              <ExternalLink size={16} className="mr-2" />
              {cert.url ? 'View Certificate' : 'Certificate Coming Soon'}
            </Button3D>
          </div>
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full animate-ping"
              style={{
                backgroundColor: cert.color,
                top: `${20 + i * 10}%`,
                left: `${15 + i * 12}%`,
                animationDelay: `${i * 0.2}s`
              }}
            />
          ))}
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
              Certifications & Badges
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Professional certifications and achievements that demonstrate my commitment to continuous learning and expertise.
          </p>

          {/* View Toggle */}
          <div className="flex justify-center space-x-4 mb-8">
            <Button3D
              variant={viewMode === 'grid' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid3X3 size={16} className="mr-2" />
              Grid View
            </Button3D>
            <Button3D
              variant={viewMode === 'carousel' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setViewMode('carousel')}
            >
              <List size={16} className="mr-2" />
              List View
            </Button3D>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <GlassCard hover className="text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">{certifications.length}</div>
            <div className="text-gray-300">Total Certifications</div>
          </GlassCard>
          
          <GlassCard hover className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">
              {certifications.filter(cert => cert.issuer.includes('IBM')).length}
            </div>
            <div className="text-gray-300">IBM Certifications</div>
          </GlassCard>
          
          <GlassCard hover className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">2024</div>
            <div className="text-gray-300">Recent Year</div>
          </GlassCard>
        </div>

        {/* Certifications Display */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {certifications.map((cert) => (
              <CertificationCard key={cert.id} cert={cert} />
            ))}
          </div>
        ) : (
          <div className="space-y-6 mb-16">
            {certifications.map((cert) => (
              <GlassCard key={cert.id} hover glow className="group cursor-pointer">
                <div className="flex items-center space-x-6 p-2">
                  {/* Badge */}
                  <div 
                    className="w-16 h-16 rounded-full border-2 flex items-center justify-center text-3xl flex-shrink-0 transition-all duration-500 group-hover:scale-110"
                    style={{ borderColor: cert.color, boxShadow: `0 0 15px ${cert.color}30` }}
                  >
                    <span>{cert.icon}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {cert.title}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Award size={16} />
                        <span>{cert.issuer}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar size={16} />
                        <span>{cert.date}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action */}
                  <div className="flex-shrink-0">
                    <Button3D size="sm" variant="outline">
                      <ExternalLink size={16} />
                    </Button3D>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        )}

        {/* Certification Journey */}
        <GlassCard>
          <h2 className="text-2xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              My Certification Journey
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-cyan-400/20 to-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
                <Star className="text-cyan-400" size={28} />
              </div>
              <h4 className="text-lg font-semibold text-cyan-400">Foundation</h4>
              <p className="text-gray-300 text-sm">
                Started with core programming and software engineering fundamentals from IBM and Microsoft.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-purple-400/20 to-purple-400/10 border border-purple-400/30 flex items-center justify-center">
                <Award className="text-purple-400" size={28} />
              </div>
              <h4 className="text-lg font-semibold text-purple-400">Specialization</h4>
              <p className="text-gray-300 text-sm">
                Advanced into data science, cloud computing, and specialized tools like Snowflake and PowerBI.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-green-400/20 to-green-400/10 border border-green-400/30 flex items-center justify-center">
                <div className="text-green-400 text-2xl">🚀</div>
              </div>
              <h4 className="text-lg font-semibold text-green-400">Future</h4>
              <p className="text-gray-300 text-sm">
                Continuing to expand expertise in AI/ML, cloud architecture, and emerging technologies.
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Certifications;