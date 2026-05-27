import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { ScrollAnimation } from './ScrollAnimation';

export const ProjectMetrics = ({ projects }) => {
    const { theme } = useTheme();

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {projects.map((project, idx) => (
                <ScrollAnimation key={idx} direction={idx % 2 === 0 ? 'left' : 'right'} delay={idx * 0.1}>
                    <div
                        className="p-6 rounded-lg border-2 cursor-pointer transition-all"
                        style={{
                            backgroundColor: theme === 'dark' ? '#1a1a2e' : '#ffffff',
                            borderColor: theme === 'dark' ? '#00f3ff' : '#e5e7eb',
                            boxShadow: theme === 'dark' ? '0 0 15px rgba(0, 243, 255, 0.2)' : '0 4px 8px rgba(0,0,0,0.05)'
                        }}
                        onMouseEnter={(e) => {
                            if (theme === 'dark') {
                                e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 243, 255, 0.5)';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (theme === 'dark') {
                                e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 243, 255, 0.2)';
                            }
                        }}
                    >
                        <h3 className="font-bold text-lg mb-4" style={{
                            color: theme === 'dark' ? '#00f3ff' : '#2563eb'
                        }}>
                            {project.name}
                        </h3>
                        
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: 'Impact', value: project.metrics?.impact || '100%' },
                                { label: 'Performance', value: project.metrics?.performance || '99%' },
                                { label: 'Users', value: project.metrics?.users || '10K+' },
                                { label: 'Status', value: project.metrics?.status || 'Active' }
                            ].map((metric, i) => (
                                <div key={i} className="p-3 rounded-lg" style={{
                                    backgroundColor: theme === 'dark' ? '#0a0a0a' : '#f5f5f5',
                                    borderLeft: `3px solid ${theme === 'dark' ? '#ff6b00' : '#a855f7'}`
                                }}>
                                    <div style={{
                                        fontSize: '12px',
                                        color: theme === 'dark' ? '#b0b0b0' : '#666'
                                    }}>
                                        {metric.label}
                                    </div>
                                    <div style={{
                                        fontSize: '18px',
                                        fontWeight: 'bold',
                                        color: theme === 'dark' ? '#ff6b00' : '#a855f7'
                                    }}>
                                        {metric.value}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </ScrollAnimation>
            ))}
        </div>
    );
};
