import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Award, Briefcase, BookOpen } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { ScrollAnimation } from './ScrollAnimation';

export const AchievementTimeline = () => {
    const { theme } = useTheme();
    const achievements = [
        { year: '2024', title: 'Full-Stack AI Engineer', desc: 'Built scalable ML systems', icon: Code, color: '#00f3ff' },
        { year: '2025', title: 'Senior Developer', desc: 'Led 5+ production projects', icon: Briefcase, color: '#ff6b00' },
        { year: '2026', title: 'Tech Speaker', desc: 'Presented at 3 conferences', icon: Award, color: '#a855f7' },
    ];

    return (
        <div className="py-20">
            <h2 className="text-4xl font-black mb-12" style={{
                background: theme === 'dark' ? 'linear-gradient(135deg, #00f3ff, #ff6b00)' : '#333',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: theme === 'dark' ? 'transparent' : 'inherit',
                backgroundClip: 'text'
            }}>
                MILESTONE_JOURNEY
            </h2>
            
            <div className="relative">
                {achievements.map((achievement, idx) => (
                    <ScrollAnimation key={idx} direction={idx % 2 === 0 ? 'left' : 'right'} delay={idx * 0.2}>
                        <motion.div
                            className="mb-8 p-6 rounded-lg border-2 flex items-start gap-6 cursor-pointer transition-all"
                            style={{
                                backgroundColor: theme === 'dark' ? '#1a1a2e' : '#ffffff',
                                borderColor: achievement.color,
                                boxShadow: `0 0 15px ${achievement.color}33`
                            }}
                            whileHover={{
                                boxShadow: `0 0 30px ${achievement.color}99`,
                                scale: 1.02
                            }}
                        >
                            <div style={{
                                width: '50px',
                                height: '50px',
                                backgroundColor: achievement.color,
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0
                            }}>
                                <achievement.icon size={28} color={theme === 'dark' ? '#000' : '#fff'} />
                            </div>
                            <div>
                                <div style={{ color: achievement.color }} className="font-mono font-bold text-sm">
                                    {achievement.year}
                                </div>
                                <h3 className="text-xl font-bold" style={{ color: theme === 'dark' ? '#fff' : '#000' }}>
                                    {achievement.title}
                                </h3>
                                <p style={{ color: theme === 'dark' ? '#b0b0b0' : '#666' }} className="text-sm mt-1">
                                    {achievement.desc}
                                </p>
                            </div>
                        </motion.div>
                    </ScrollAnimation>
                ))}
            </div>
        </div>
    );
};
