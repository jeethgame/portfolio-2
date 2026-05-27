import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Github } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { ScrollAnimation } from './ScrollAnimation';

export const GitHubStats = () => {
    const { theme } = useTheme();
    const [stats, setStats] = useState({ stars: 0, repos: 0, contributions: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulated GitHub stats - replace with actual API call if needed
        const fetchStats = async () => {
            setTimeout(() => {
                setStats({ stars: 1250, repos: 42, contributions: 1580 });
                setLoading(false);
            }, 1000);
        };
        fetchStats();
    }, []);

    const statItems = [
        { label: 'GitHub Stars', value: stats.stars, icon: Star },
        { label: 'Repositories', value: stats.repos, icon: Github },
        { label: 'Contributions', value: stats.contributions, icon: Github },
    ];

    return (
        <ScrollAnimation>
            <motion.div
                className="p-8 rounded-lg border-2"
                style={{
                    backgroundColor: theme === 'dark' ? '#1a1a2e' : '#ffffff',
                    borderColor: theme === 'dark' ? '#00f3ff' : '#e5e7eb',
                    boxShadow: theme === 'dark' ? '0 0 20px rgba(0, 243, 255, 0.2)' : '0 4px 8px rgba(0,0,0,0.05)'
                }}
                whileHover={{
                    boxShadow: theme === 'dark' ? '0 0 40px rgba(0, 243, 255, 0.5)' : '0 8px 16px rgba(0,0,0,0.1)'
                }}
            >
                <h3 className="text-2xl font-black mb-6" style={{
                    background: theme === 'dark' ? 'linear-gradient(135deg, #00f3ff, #a855f7)' : '#333',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: theme === 'dark' ? 'transparent' : 'inherit',
                    backgroundClip: 'text'
                }}>
                    GITHUB_ACTIVITY
                </h3>

                <div className="grid grid-cols-3 gap-6">
                    {statItems.map((item, idx) => (
                        <motion.div
                            key={idx}
                            className="text-center p-4 rounded-lg border"
                            style={{
                                backgroundColor: theme === 'dark' ? '#0a0a0a' : '#f5f5f5',
                                borderColor: theme === 'dark' ? '#ff6b00' : '#d1d5db'
                            }}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: idx * 0.1, type: 'spring' }}
                        >
                            <item.icon size={24} style={{
                                color: theme === 'dark' ? '#00f3ff' : '#2563eb',
                                margin: '0 auto 8px'
                            }} />
                            <div className="text-2xl font-bold" style={{
                                color: theme === 'dark' ? '#00f3ff' : '#2563eb'
                            }}>
                                {loading ? '...' : item.value}
                            </div>
                            <div style={{
                                fontSize: '12px',
                                color: theme === 'dark' ? '#b0b0b0' : '#666'
                            }}>
                                {item.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </ScrollAnimation>
    );
};
