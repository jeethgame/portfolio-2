import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Download, Mail, ArrowRight, Sparkles, Code, Brain } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';
import Button3D from '../components/UI/Button3D';
import AnimatedText from '../components/UI/AnimatedText';
import { portfolioData } from '../mock/portfolioData';

const Home = () => {
  const { personal } = portfolioData;
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center w-full" ref={heroRef}>
          {/* Floating 3D Elements - Hidden on small screens for better performance */}
          <div className="hidden lg:block absolute top-20 left-10 animate-float">
            <div className="w-16 h-16 xl:w-20 xl:h-20 rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-400/20 backdrop-blur-sm border border-cyan-400/30 flex items-center justify-center">
              <Brain className="text-cyan-400" size={28} />
            </div>
          </div>
          <div className="hidden lg:block absolute top-40 right-20 animate-float-delay">
            <div className="w-20 h-20 xl:w-24 xl:h-24 rounded-full bg-gradient-to-r from-purple-400/20 to-pink-400/20 backdrop-blur-sm border border-purple-400/30 flex items-center justify-center">
              <Code className="text-purple-400" size={32} />
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 space-y-6 lg:space-y-8">
            {/* Greeting */}
            <div className="inline-flex items-center px-3 sm:px-4 py-2 rounded-full bg-gray-800/50 border border-cyan-400/30 backdrop-blur-sm mb-4 lg:mb-6">
              <Sparkles className="text-cyan-400 mr-2 flex-shrink-0" size={16} />
              <span className="text-cyan-400 font-medium text-xs sm:text-sm">Welcome to my portfolio</span>
            </div>

            {/* Hero Text */}
            <div className="space-y-3 lg:space-y-4">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                <span className="block text-white mb-2 lg:mb-3">
                  Hi, I'm{' '}
                  <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent whitespace-nowrap">
                    Prajeeth&nbsp;H
                  </span>
                </span>
              </h1>
              
              <div className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 font-normal max-w-3xl mx-auto px-4">
                <AnimatedText 
                  text="an AI/ML enthusiast and full-stack developer exploring the future of technology."
                  delay={1000}
                  speed={30}
                />
              </div>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base lg:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed px-4">
              {personal.about}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mt-6 lg:mt-8 px-4">
              <Button3D 
                size="md"
                className="group w-full sm:w-auto"
                onClick={() => window.open(personal.resumeUrl, '_blank')}
              >
                <Download className="mr-2 group-hover:animate-bounce flex-shrink-0" size={18} />
                <span className="whitespace-nowrap text-sm">Download Resume</span>
              </Button3D>
              
              <Link to="/contact" className="w-full sm:w-auto">
                <Button3D variant="outline" size="md" className="group w-full">
                  <Mail className="mr-2 group-hover:rotate-12 transition-transform flex-shrink-0" size={18} />
                  <span className="whitespace-nowrap text-sm">Contact Me</span>
                </Button3D>
              </Link>
              
              <Link to="/projects" className="w-full sm:w-auto">
                <Button3D variant="secondary" size="md" className="group w-full">
                  <span className="whitespace-nowrap text-sm">View Projects</span>
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform flex-shrink-0" size={18} />
                </Button3D>
              </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4 mt-8 lg:mt-12 max-w-3xl mx-auto px-4">
              <GlassCard hover glow className="text-center p-3 lg:p-4">
                <div className="text-xl lg:text-2xl font-bold text-cyan-400 mb-1">8+</div>
                <div className="text-gray-300 text-xs lg:text-sm">Certifications</div>
              </GlassCard>
              
              <GlassCard hover glow className="text-center p-3 lg:p-4">
                <div className="text-xl lg:text-2xl font-bold text-purple-400 mb-1">4+</div>
                <div className="text-gray-300 text-xs lg:text-sm">Projects (Coming Soon)</div>
              </GlassCard>
              
              <GlassCard hover glow className="text-center p-3 lg:p-4">
                <div className="text-xl lg:text-2xl font-bold text-green-400 mb-1">2024</div>
                <div className="text-gray-300 text-xs lg:text-sm">Started Journey</div>
              </GlassCard>
            </div>
          </div>
        </div>

        {/* Scroll Indicator - Only show on larger screens */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block">
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Overview Section */}
      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8 lg:mb-12">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Quick Overview
            </span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <Link to="/skills" className="group">
              <GlassCard hover className="text-center group cursor-pointer p-4 sm:p-5 h-full flex flex-col justify-center transition-all duration-500 hover:scale-105">
                <div className="text-3xl lg:text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">🚀</div>
                <h3 className="text-base sm:text-lg font-semibold text-cyan-400 mb-2 group-hover:text-cyan-300 transition-colors">Skills</h3>
                <p className="text-gray-400 text-xs lg:text-sm">Python, C++, AI/ML & More</p>
              </GlassCard>
            </Link>
            
            <Link to="/certifications" className="group">
              <GlassCard hover className="text-center group cursor-pointer p-4 sm:p-5 h-full flex flex-col justify-center transition-all duration-500 hover:scale-105">
                <div className="text-3xl lg:text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">🏆</div>
                <h3 className="text-base sm:text-lg font-semibold text-purple-400 mb-2 group-hover:text-purple-300 transition-colors">Certifications</h3>
                <p className="text-gray-400 text-xs lg:text-sm">IBM, Microsoft, Snowflake</p>
              </GlassCard>
            </Link>
            
            <Link to="/projects" className="group">
              <GlassCard hover className="text-center group cursor-pointer p-4 sm:p-5 h-full flex flex-col justify-center transition-all duration-500 hover:scale-105">
                <div className="text-3xl lg:text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">💼</div>
                <h3 className="text-base sm:text-lg font-semibold text-green-400 mb-2 group-hover:text-green-300 transition-colors">Projects</h3>
                <p className="text-gray-400 text-xs lg:text-sm">AI/ML Applications</p>
              </GlassCard>
            </Link>
            
            <Link to="/experience" className="group">
              <GlassCard hover className="text-center group cursor-pointer p-4 sm:p-5 h-full flex flex-col justify-center transition-all duration-500 hover:scale-105">
                <div className="text-3xl lg:text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">🎯</div>
                <h3 className="text-base sm:text-lg font-semibold text-yellow-400 mb-2 group-hover:text-yellow-300 transition-colors">Experience</h3>
                <p className="text-gray-400 text-xs lg:text-sm">Student Partner at Internshala</p>
              </GlassCard>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;