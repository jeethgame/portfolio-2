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
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <div className="max-w-7xl mx-auto text-center" ref={heroRef}>
          {/* Floating 3D Elements */}
          <div className="absolute top-20 left-10 animate-float">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-400/20 backdrop-blur-sm border border-cyan-400/30 flex items-center justify-center">
              <Brain className="text-cyan-400" size={24} />
            </div>
          </div>
          <div className="absolute top-40 right-20 animate-float-delay">
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-400/20 to-pink-400/20 backdrop-blur-sm border border-purple-400/30 flex items-center justify-center">
              <Code className="text-purple-400" size={28} />
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 space-y-8">
            {/* Greeting */}
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gray-800/50 border border-cyan-400/30 backdrop-blur-sm mb-8">
              <Sparkles className="text-cyan-400 mr-2" size={20} />
              <span className="text-cyan-400 font-medium">Welcome to my portfolio</span>
            </div>

            {/* Hero Text */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="block text-white mb-4">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Prajeeth
                </span>
              </span>
              <div className="text-2xl md:text-3xl text-gray-300 font-normal">
                <AnimatedText 
                  text="an AI/ML enthusiast and full-stack developer exploring the future of technology."
                  delay={1000}
                  speed={30}
                />
              </div>
            </h1>

            {/* Description */}
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              {personal.about}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
              <Button3D 
                size="lg"
                className="group"
                onClick={() => window.open(personal.resumeUrl, '_blank')}
              >
                <Download className="mr-2 group-hover:animate-bounce" size={20} />
                Download Resume
              </Button3D>
              
              <Link to="/contact">
                <Button3D variant="outline" size="lg" className="group">
                  <Mail className="mr-2 group-hover:rotate-12 transition-transform" size={20} />
                  Contact Me
                </Button3D>
              </Link>
              
              <Link to="/projects">
                <Button3D variant="secondary" size="lg" className="group">
                  View Projects
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button3D>
              </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-4xl mx-auto">
              <GlassCard hover glow className="text-center">
                <div className="text-3xl font-bold text-cyan-400 mb-2">8+</div>
                <div className="text-gray-300">Certifications</div>
              </GlassCard>
              
              <GlassCard hover glow className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">4+</div>
                <div className="text-gray-300">Projects (Coming Soon)</div>
              </GlassCard>
              
              <GlassCard hover glow className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">2024</div>
                <div className="text-gray-300">Started Journey</div>
              </GlassCard>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Overview Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Quick Overview
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link to="/skills">
              <GlassCard hover className="text-center group cursor-pointer">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-semibold text-cyan-400 mb-2">Skills</h3>
                <p className="text-gray-400 text-sm">Python, C++, AI/ML & More</p>
              </GlassCard>
            </Link>
            
            <Link to="/certifications">
              <GlassCard hover className="text-center group cursor-pointer">
                <div className="text-4xl mb-4">🏆</div>
                <h3 className="text-xl font-semibold text-purple-400 mb-2">Certifications</h3>
                <p className="text-gray-400 text-sm">IBM, Microsoft, Snowflake</p>
              </GlassCard>
            </Link>
            
            <Link to="/projects">
              <GlassCard hover className="text-center group cursor-pointer">
                <div className="text-4xl mb-4">💼</div>
                <h3 className="text-xl font-semibold text-green-400 mb-2">Projects</h3>
                <p className="text-gray-400 text-sm">AI/ML Applications</p>
              </GlassCard>
            </Link>
            
            <Link to="/experience">
              <GlassCard hover className="text-center group cursor-pointer">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-semibold text-yellow-400 mb-2">Experience</h3>
                <p className="text-gray-400 text-sm">Student Partner at Internshala</p>
              </GlassCard>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;