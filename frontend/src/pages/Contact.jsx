import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, ExternalLink, MessageSquare } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';
import Button3D from '../components/UI/Button3D';
import { portfolioData } from '../mock/portfolioData';

const Contact = () => {
    const { personal, socialLinks } = portfolioData;
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Mock form submission
        setTimeout(() => {
            alert('Message sent successfully! (This is a mock submission)');
            setFormData({ name: '', email: '', subject: '', message: '' });
            setIsSubmitting(false);
        }, 2000);
    };

    const contactMethods = [
        {
            icon: Mail,
            title: 'Email',
            value: personal.email,
            href: `mailto:${personal.email}`,
            color: 'text-cyan-400',
            bgColor: 'from-cyan-400/20 to-cyan-400/10',
            borderColor: 'border-cyan-400/30'
        },
        {
            icon: Github,
            title: 'GitHub',
            value: '@Prajeeth-12',
            href: socialLinks.github,
            color: 'text-purple-400',
            bgColor: 'from-purple-400/20 to-purple-400/10',
            borderColor: 'border-purple-400/30'
        },
        {
            icon: Linkedin,
            title: 'LinkedIn',
            value: 'Prajeeth H',
            href: socialLinks.linkedin,
            color: 'text-green-400',
            bgColor: 'from-green-400/20 to-green-400/10',
            borderColor: 'border-green-400/30'
        },
        {
            icon: MapPin,
            title: 'Location',
            value: personal.location,
            href: '#',
            color: 'text-yellow-400',
            bgColor: 'from-yellow-400/20 to-yellow-400/10',
            borderColor: 'border-yellow-400/30'
        }
    ];

    const socialPlatforms = [
        {
            name: 'LeetCode',
            icon: '🧩',
            href: socialLinks.leetcode,
            description: 'Competitive Programming'
        },
        {
            name: 'HackerRank',
            icon: '⚡',
            href: socialLinks.hackerrank,
            description: 'Problem Solving'
        },
        {
            name: 'GitHub',
            icon: '💻',
            href: socialLinks.github,
            description: 'Code Repository'
        },
        {
            name: 'LinkedIn',
            icon: '💼',
            href: socialLinks.linkedin,
            description: 'Professional Network'
        }
    ];

    return (
        <div className="min-h-screen py-20 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold mb-6">
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            Get In Touch
                        </span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        I'm always excited to connect with fellow developers, potential collaborators, and anyone interested in AI and technology.
                        Let's start a conversation!
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    {/* Contact Form */}
                    <GlassCard glow>
                        <div className="flex items-center space-x-3 mb-8">
                            <MessageSquare className="text-cyan-400" size={28} />
                            <h2 className="text-2xl font-bold text-white">Send a Message</h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
                                        placeholder="Enter your name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
                                        placeholder="your.email@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
                                    placeholder="What would you like to discuss?"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                    rows={6}
                                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 resize-none"
                                    placeholder="Tell me about your project, question, or just say hello!"
                                />
                            </div>

                            <Button3D
                                type="submit"
                                size="lg"
                                className="w-full group"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <div className="flex items-center">
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                                        Sending...
                                    </div>
                                ) : (
                                    <>
                                        <Send className="mr-2 group-hover:translate-x-1 transition-transform" size={20} />
                                        Send Message
                                    </>
                                )}
                            </Button3D>
                        </form>
                    </GlassCard>

                    {/* Contact Information */}
                    <div className="space-y-6">
                        <GlassCard>
                            <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
                            <div className="space-y-4">
                                {contactMethods.map((method, index) => (
                                    <a
                                        key={index}
                                        href={method.href}
                                        target={method.href.startsWith('http') ? '_blank' : '_self'}
                                        rel={method.href.startsWith('http') ? 'noopener noreferrer' : ''}
                                        className="group flex items-center space-x-4 p-4 rounded-lg bg-gray-800/30 border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-300"
                                    >
                                        <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${method.bgColor} border ${method.borderColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                            <method.icon className={method.color} size={20} />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className={`font-semibold ${method.color} group-hover:text-cyan-300 transition-colors`}>
                                                {method.title}
                                            </h3>
                                            <p className="text-gray-300 text-sm">{method.value}</p>
                                        </div>
                                        {method.href !== '#' && (
                                            <ExternalLink className="text-gray-400 group-hover:text-cyan-400 transition-colors" size={16} />
                                        )}
                                    </a>
                                ))}
                            </div>
                        </GlassCard>

                        <GlassCard>
                            <h2 className="text-2xl font-bold text-white mb-6">Find Me Online</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {socialPlatforms.map((platform, index) => (
                                    <a
                                        key={index}
                                        href={platform.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group text-center p-4 rounded-lg bg-gray-800/30 border border-gray-700/50 hover:border-purple-400/50 transition-all duration-300"
                                    >
                                        <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                                            {platform.icon}
                                        </div>
                                        <h3 className="font-semibold text-purple-400 group-hover:text-purple-300 transition-colors">
                                            {platform.name}
                                        </h3>
                                        <p className="text-gray-400 text-xs mt-1">{platform.description}</p>
                                    </a>
                                ))}
                            </div>
                        </GlassCard>
                    </div>
                </div>

                {/* Call to Action */}
                <GlassCard className="text-center">
                    <h2 className="text-2xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            Let's Build Something Amazing Together
                        </span>
                    </h2>
                    <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                        Whether you're looking for a collaborator on an exciting project, need help with AI/ML development,
                        or just want to connect with a fellow tech enthusiast, I'd love to hear from you!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button3D onClick={() => window.location.href = `mailto:${personal.email}`}>
                            <Mail size={16} className="mr-2" />
                            Email Me Directly
                        </Button3D>
                        <Button3D variant="outline" onClick={() => window.open(socialLinks.linkedin, '_blank')}>
                            <Linkedin size={16} className="mr-2" />
                            Connect on LinkedIn
                        </Button3D>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};

export default Contact;