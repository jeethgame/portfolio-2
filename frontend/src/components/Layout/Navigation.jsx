import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, User, Award, Briefcase, GraduationCap, FileText, Mail, MessageSquare } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/about', label: 'About', icon: User },
    { path: '/skills', label: 'Skills', icon: Award },
    { path: '/certifications', label: 'Certifications', icon: Award },
    { path: '/projects', label: 'Projects', icon: Briefcase },
    { path: '/experience', label: 'Experience', icon: Briefcase },
    { path: '/education', label: 'Education', icon: GraduationCap },
    { path: '/resume', label: 'Resume', icon: FileText },
    { path: '/contact', label: 'Contact', icon: Mail },
    { path: '/testimonials', label: 'Testimonials', icon: MessageSquare }
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-black/20 backdrop-blur-xl border-b border-cyan-500/20' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            {/* Logo */}
            <Link to="/" className="text-lg sm:text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent whitespace-nowrap mr-6">
              Prajeeth&nbsp;H
            </Link>

            {/* Large Desktop Menu (1400px+) */}
            <div className="hidden 2xl:flex items-center space-x-0.5">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group relative px-3 py-2 rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'bg-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/20'
                        : 'text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 hover:shadow-md hover:shadow-cyan-500/10'
                    }`}
                  >
                    <div className="flex items-center space-x-1.5">
                      <Icon size={14} />
                      <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
                    </div>
                    {isActive && (
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-pulse" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Medium Desktop Menu (1024px - 1400px) */}
            <div className="hidden xl:flex 2xl:hidden items-center space-x-0.5">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group relative px-2 py-2 rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'bg-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/20'
                        : 'text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 hover:shadow-md hover:shadow-cyan-500/10'
                    }`}
                  >
                    <div className="flex items-center space-x-1">
                      <Icon size={13} />
                      <span className="text-xs font-medium whitespace-nowrap">{item.label}</span>
                    </div>
                    {isActive && (
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-5 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-pulse" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Small Desktop Menu (768px - 1024px) */}
            <div className="hidden lg:flex xl:hidden items-center space-x-0.5">
              {navItems.slice(0, 7).map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group relative p-2 rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'bg-cyan-500/20 text-cyan-400'
                        : 'text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10'
                    }`}
                    title={item.label}
                  >
                    <Icon size={14} />
                    {isActive && (
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-5 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full" />
                    )}
                  </Link>
                );
              })}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all duration-300"
                title="More options"
              >
                <Menu size={14} />
              </button>
            </div>

            {/* Tablet Menu (Medium screens) */}
            <div className="hidden md:flex lg:hidden items-center space-x-0.5">
              {navItems.slice(0, 5).map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group relative p-2 rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'bg-cyan-500/20 text-cyan-400'
                        : 'text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10'
                    }`}
                    title={item.label}
                  >
                    <Icon size={16} />
                    {isActive && (
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-5 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full" />
                    )}
                  </Link>
                );
              })}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all duration-300"
                title="More options"
              >
                <Menu size={16} />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 relative"
            >
              <div className="relative w-6 h-6">
                <span className={`absolute top-1 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`absolute top-3 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
                <span className={`absolute top-5 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-500 ease-in-out ${
          isOpen 
            ? 'max-h-screen opacity-100 bg-black/95 backdrop-blur-xl border-b border-cyan-500/20' 
            : 'max-h-0 opacity-0'
        } overflow-hidden`}>
          <div className="px-4 py-6 space-y-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`group flex items-center space-x-4 w-full px-4 py-4 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border-l-4 border-cyan-400 shadow-lg shadow-cyan-500/10'
                      : 'text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/5 hover:shadow-md'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${isActive ? 'bg-cyan-400/10' : 'bg-gray-700/30'}`}>
                    <Icon size={20} />
                  </div>
                  <span className="font-medium text-base">{item.label}</span>
                  {isActive && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Tablet Extended Menu (for lg screens showing icons only) */}
        <div className={`hidden lg:flex xl:hidden transition-all duration-300 ${
          isOpen 
            ? 'max-h-screen opacity-100 bg-black/90 backdrop-blur-xl border-b border-cyan-500/20' 
            : 'max-h-0 opacity-0'
        } overflow-hidden`}>
          <div className="w-full px-4 py-4 flex justify-center space-x-2">
            {navItems.slice(7).map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`group relative p-3 rounded-lg transition-all duration-300 ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-400'
                      : 'text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10'
                  }`}
                  title={item.label}
                >
                  <Icon size={20} />
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.label}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Medium Tablet Extended Menu (for md screens) */}
        <div className={`hidden md:flex lg:hidden transition-all duration-300 ${
          isOpen 
            ? 'max-h-screen opacity-100 bg-black/90 backdrop-blur-xl border-b border-cyan-500/20' 
            : 'max-h-0 opacity-0'
        } overflow-hidden`}>
          <div className="w-full px-4 py-4 flex justify-center space-x-2">
            {navItems.slice(5).map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`group relative p-3 rounded-lg transition-all duration-300 ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-400'
                      : 'text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10'
                  }`}
                  title={item.label}
                >
                  <Icon size={20} />
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.label}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Spacer for fixed navigation */}
      <div className="h-14" />
    </>
  );
};

export default Navigation;