import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

export const OnlineStatus = () => {
    const { theme } = useTheme();
    const [isOnline, setIsOnline] = useState(true);

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    return (
        <motion.div
            className="fixed bottom-32 right-6 flex items-center gap-3 px-4 py-2 rounded-lg border-2 z-40"
            style={{
                backgroundColor: isOnline ? (theme === 'dark' ? '#0d3d1f' : '#f0fdf4') : '#fee2e2',
                borderColor: isOnline ? '#10b981' : '#ef4444'
            }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            aria-label={`Status: ${isOnline ? 'Online' : 'Offline'}`}
        >
            <motion.div
                className="w-2 h-2 rounded-full"
                style={{
                    backgroundColor: isOnline ? '#10b981' : '#ef4444'
                }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-xs font-bold" style={{
                color: isOnline ? '#10b981' : '#ef4444'
            }}>
                {isOnline ? 'ONLINE' : 'OFFLINE'}
            </span>
            <span className="text-xs" style={{
                color: isOnline ? '#10b981' : '#ef4444'
            }}>
                {isOnline ? '→ AVAILABLE' : '→ UNAVAILABLE'}
            </span>
        </motion.div>
    );
};
