import React from 'react';
import { motion } from 'framer-motion';
import { Users, MessageCircle, Heart } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { ScrollAnimation } from './ScrollAnimation';

export const SocialProofSection = () => {
    const { theme } = useTheme();
    const testimonials = [
        {
            name: 'Alex Johnson',
            role: 'CTO at TechCorp',
            text: 'Prajeeth delivered exceptional results. Highly recommended!',
            image: '👨‍💼'
        },
        {
            name: 'Sarah Chen',
            role: 'Product Manager',
            text: 'Best collaboration experience. Amazing attention to detail.',
            image: '👩‍💼'
        },
        {
            name: 'Mike Davis',
            role: 'Startup Founder',
            text: 'Transformed our architecture. Incredible problem solver!',
            image: '👨‍🚀'
        },
    ];

    return (
        <div className="py-20">
            <ScrollAnimation>
                <h2 className="text-4xl font-black mb-12" style={{
                    background: theme === 'dark' ? 'linear-gradient(135deg, #ff6b00, #00f3ff)' : '#333',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: theme === 'dark' ? 'transparent' : 'inherit',
                    backgroundClip: 'text'
                }}>
                    SOCIAL_PROOF
                </h2>
            </ScrollAnimation>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((testimonial, idx) => (
                    <ScrollAnimation key={idx} direction="up" delay={idx * 0.15}>
                        <motion.div
                            className="p-6 rounded-lg border-2"
                            style={{
                                backgroundColor: theme === 'dark' ? '#1a1a2e' : '#ffffff',
                                borderColor: theme === 'dark' ? '#a855f7' : '#d1d5db'
                            }}
                            whileHover={{
                                scale: 1.05,
                                boxShadow: theme === 'dark' ? '0 0 30px rgba(168, 85, 247, 0.5)' : '0 8px 16px rgba(0,0,0,0.1)'
                            }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div style={{ fontSize: '32px' }}>{testimonial.image}</div>
                                <div>
                                    <div className="font-bold">{testimonial.name}</div>
                                    <div style={{
                                        fontSize: '12px',
                                        color: theme === 'dark' ? '#b0b0b0' : '#666'
                                    }}>
                                        {testimonial.role}
                                    </div>
                                </div>
                            </div>
                            <p style={{
                                color: theme === 'dark' ? '#d0d0d0' : '#333',
                                fontStyle: 'italic'
                            }}>
                                "{testimonial.text}"
                            </p>
                            <div className="flex gap-2 mt-4" style={{
                                color: theme === 'dark' ? '#ff6b00' : '#f59e0b'
                            }}>
                                {[...Array(5)].map((_, i) => (
                                    <Heart key={i} size={16} fill="currentColor" />
                                ))}
                            </div>
                        </motion.div>
                    </ScrollAnimation>
                ))}
            </div>
        </div>
    );
};
