import React, { useEffect, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

export const CustomCursorTracker = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(false);
    const { theme } = useTheme();

    useEffect(() => {
        const handleMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
            setIsVisible(true);
        };

        const handleMouseLeave = () => setIsVisible(false);

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    if (theme !== 'dark' || !isVisible) return null;

    return (
        <>
            <div
                className="fixed pointer-events-none z-50 rounded-full border-2"
                style={{
                    left: `${position.x}px`,
                    top: `${position.y}px`,
                    transform: 'translate(-50%, -50%)',
                    width: '30px',
                    height: '30px',
                    borderColor: '#00f3ff',
                    boxShadow: '0 0 15px rgba(0, 243, 255, 0.5)',
                    transition: 'all 0.1s ease-out'
                }}
            />
            <div
                className="fixed pointer-events-none z-50 rounded-full"
                style={{
                    left: `${position.x}px`,
                    top: `${position.y}px`,
                    transform: 'translate(-50%, -50%)',
                    width: '8px',
                    height: '8px',
                    backgroundColor: '#ff6b00',
                    boxShadow: '0 0 10px rgba(255, 107, 0, 0.8)'
                }}
            />
        </>
    );
};
