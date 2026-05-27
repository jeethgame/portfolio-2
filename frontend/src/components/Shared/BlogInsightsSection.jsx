import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { ScrollAnimation } from './ScrollAnimation';

export const BlogInsightsSection = () => {
    const { theme } = useTheme();
    const blogs = [
        {
            title: 'Building Scalable AI Systems',
            category: 'AI/ML',
            readTime: '8 min',
            date: 'May 2026',
            excerpt: 'Deep dive into architecture patterns for production ML systems.'
        },
        {
            title: 'Full-Stack Performance Optimization',
            category: 'Backend',
            readTime: '6 min',
            date: 'Apr 2026',
            excerpt: 'Practical techniques to reduce latency and improve throughput.'
        },
        {
            title: 'Modern React Patterns',
            category: 'Frontend',
            readTime: '7 min',
            date: 'Mar 2026',
            excerpt: 'Advanced React patterns and hooks for clean, efficient code.'
        },
    ];

    const categoryColors = {
        'AI/ML': '#00f3ff',
        'Backend': '#ff6b00',
        'Frontend': '#a855f7'
    };

    return (
        <div className="py-20">
            <ScrollAnimation>
                <h2 className="text-4xl font-black mb-12" style={{
                    background: theme === 'dark' ? 'linear-gradient(135deg, #a855f7, #ff6b00)' : '#333',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: theme === 'dark' ? 'transparent' : 'inherit',
                    backgroundClip: 'text'
                }}>
                    INSIGHTS_&_ARTICLES
                </h2>
            </ScrollAnimation>

            <div className="space-y-6">
                {blogs.map((blog, idx) => (
                    <ScrollAnimation key={idx} direction="right" delay={idx * 0.1}>
                        <motion.div
                            className="p-6 rounded-lg border-2 cursor-pointer group"
                            style={{
                                backgroundColor: theme === 'dark' ? '#1a1a2e' : '#ffffff',
                                borderColor: categoryColors[blog.category] || '#00f3ff'
                            }}
                            whileHover={{
                                scale: 1.02,
                                boxShadow: `0 0 30px ${categoryColors[blog.category]}66`
                            }}
                        >
                            <div className="flex justify-between items-start mb-3">
                                <span className="px-3 py-1 rounded-full text-xs font-bold" style={{
                                    backgroundColor: categoryColors[blog.category] + '22',
                                    color: categoryColors[blog.category]
                                }}>
                                    {blog.category}
                                </span>
                                <ArrowRight size={20} style={{
                                    color: categoryColors[blog.category],
                                    transform: 'translateX(0)',
                                    transition: 'all 0.3s'
                                }} className="group-hover:translate-x-2" />
                            </div>
                            
                            <h3 className="text-xl font-bold mb-2" style={{
                                color: theme === 'dark' ? '#fff' : '#000'
                            }}>
                                {blog.title}
                            </h3>
                            
                            <p style={{
                                color: theme === 'dark' ? '#b0b0b0' : '#666',
                                marginBottom: '12px'
                            }} className="text-sm">
                                {blog.excerpt}
                            </p>
                            
                            <div className="flex gap-4 text-xs" style={{
                                color: theme === 'dark' ? '#808080' : '#999'
                            }}>
                                <div className="flex items-center gap-1">
                                    <Calendar size={14} />
                                    {blog.date}
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock size={14} />
                                    {blog.readTime} read
                                </div>
                            </div>
                        </motion.div>
                    </ScrollAnimation>
                ))}
            </div>
        </div>
    );
};
