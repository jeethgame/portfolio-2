import React from 'react';
import { Github, Linkedin, Mail, Code, Heart } from 'lucide-react';
import { portfolioData } from '../../mock/portfolioData';

const Footer = () => {
  const { socialLinks } = portfolioData;

  const socialIcons = [
    { href: socialLinks.github, icon: Github, label: 'GitHub' },
    { href: socialLinks.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { href: `mailto:${socialLinks.email}`, icon: Mail, label: 'Email' },
    { href: socialLinks.leetcode, icon: Code, label: 'LeetCode' },
  ];

  return (
    <footer className="relative z-10 bg-black/40 backdrop-blur-xl border-t border-cyan-500/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Prajeeth&nbsp;H
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              AI & ML Engineer | Python Developer
            </p>
            <p className="text-gray-500 text-xs">
              Exploring the future of technology through artificial intelligence and machine learning.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-cyan-400">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {['About', 'Skills', 'Projects', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`/${link.toLowerCase()}`}
                  className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-cyan-400">Connect</h4>
            <div className="flex space-x-4">
              {socialIcons.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 rounded-full bg-gray-800/50 border border-gray-700 hover:border-cyan-400 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/25"
                >
                  <Icon size={20} className="text-gray-400 group-hover:text-cyan-400 transition-colors duration-300" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © 2024 Prajeeth H. All rights reserved.
          </p>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <span>Built with</span>
            <Heart size={16} className="text-red-400" />
            <span>and React</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;