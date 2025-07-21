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
            <div className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-gray-800/50 border border-cyan-400/30 backdrop-blur-sm mb-6 lg:mb-8">
              <Sparkles className="text-cyan-400 mr-2 flex-shrink-0" size={18} />
              <span className="text-cyan-400 font-medium text-sm sm:text-base">Welcome to my portfolio</span>
            </div>

            {/* Hero Text */}
            <div className="space-y-4 lg:space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                <span className="block text-white mb-2 lg:mb-4">
                  Hi, I'm{' '}
                  <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent whitespace-nowrap">
                    Prajeeth&nbsp;H
                  </span>
                </span>
              </h1>
              
              <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 font-normal max-w-4xl mx-auto px-4">
                <AnimatedText 
                  text="an AI/ML enthusiast and full-stack developer exploring the future of technology."
                  delay={1000}
                  speed={30}
                />
              </div>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed px-4">
              {personal.about}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mt-8 lg:mt-12 px-4">
              <Button3D 
                size="lg"
                className="group w-full sm:w-auto"
                onClick={() => window.open(personal.resumeUrl, '_blank')}
              >
                <Download className="mr-2 group-hover:animate-bounce flex-shrink-0" size={20} />
                <span className="whitespace-nowrap">Download Resume</span>
              </Button3D>
              
              <Link to="/contact" className="w-full sm:w-auto">
                <Button3D variant="outline" size="lg" className="group w-full">
                  <Mail className="mr-2 group-hover:rotate-12 transition-transform flex-shrink-0" size={20} />
                  <span className="whitespace-nowrap">Contact Me</span>
                </Button3D>
              </Link>
              
              <Link to="/projects" className="w-full sm:w-auto">
                <Button3D variant="secondary" size="lg" className="group w-full">
                  <span className="whitespace-nowrap">View Projects</span>
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform flex-shrink-0" size={20} />
                </Button3D>
              </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mt-12 lg:mt-20 max-w-4xl mx-auto px-4">
              <GlassCard hover glow className="text-center p-4 lg:p-6">
                <div className="text-2xl lg:text-3xl font-bold text-cyan-400 mb-2">8+</div>
                <div className="text-gray-300 text-sm lg:text-base">Certifications</div>
              </GlassCard>
              
              <GlassCard hover glow className="text-center p-4 lg:p-6">
                <div className="text-2xl lg:text-3xl font-bold text-purple-400 mb-2">4+</div>
                <div className="text-gray-300 text-sm lg:text-base">Projects (Coming Soon)</div>
              </GlassCard>
              
              <GlassCard hover glow className="text-center p-4 lg:p-6">
                <div className="text-2xl lg:text-3xl font-bold text-green-400 mb-2">2024</div>
                <div className="text-gray-300 text-sm lg:text-base">Started Journey</div>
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
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 lg:mb-16">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Quick Overview
            </span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <Link to="/skills" className="group">
              <GlassCard hover className="text-center group cursor-pointer p-4 sm:p-6 h-full flex flex-col justify-center transition-all duration-500 hover:scale-105">
                <div className="text-4xl lg:text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">🚀</div>
                <h3 className="text-lg sm:text-xl font-semibold text-cyan-400 mb-2 group-hover:text-cyan-300 transition-colors">Skills</h3>
                <p className="text-gray-400 text-sm lg:text-base">Python, C++, AI/ML & More</p>
              </GlassCard>
            </Link>
            
            <Link to="/certifications" className="group">
              <GlassCard hover className="text-center group cursor-pointer p-4 sm:p-6 h-full flex flex-col justify-center transition-all duration-500 hover:scale-105">
                <div className="text-4xl lg:text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">🏆</div>
                <h3 className="text-lg sm:text-xl font-semibold text-purple-400 mb-2 group-hover:text-purple-300 transition-colors">Certifications</h3>
                <p className="text-gray-400 text-sm lg:text-base">IBM, Microsoft, Snowflake</p>
              </GlassCard>
            </Link>
            
            <Link to="/projects" className="group">
              <GlassCard hover className="text-center group cursor-pointer p-4 sm:p-6 h-full flex flex-col justify-center transition-all duration-500 hover:scale-105">
                <div className="text-4xl lg:text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">💼</div>
                <h3 className="text-lg sm:text-xl font-semibold text-green-400 mb-2 group-hover:text-green-300 transition-colors">Projects</h3>
                <p className="text-gray-400 text-sm lg:text-base">AI/ML Applications</p>
              </GlassCard>
            </Link>
            
            <Link to="/experience" className="group">
              <GlassCard hover className="text-center group cursor-pointer p-4 sm:p-6 h-full flex flex-col justify-center transition-all duration-500 hover:scale-105">
                <div className="text-4xl lg:text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">🎯</div>
                <h3 className="text-lg sm:text-xl font-semibold text-yellow-400 mb-2 group-hover:text-yellow-300 transition-colors">Experience</h3>
                <p className="text-gray-400 text-sm lg:text-base">Student Partner at Internshala</p>
              </GlassCard>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;