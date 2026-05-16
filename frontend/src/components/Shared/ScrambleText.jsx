import React, { useState, useEffect, useCallback } from 'react';

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';

export const ScrambleText = ({ text, delay = 0, duration = 1000 }) => {
    const [displayValue, setDisplayValue] = useState('');
    const [isHovered, setIsHovered] = useState(false);

    const scramble = useCallback(() => {
        let iteration = 0;
        const interval = setInterval(() => {
            setDisplayValue(prev => 
                text.split('')
                    .map((char, index) => {
                        if (index < iteration) {
                            return text[index];
                        }
                        return characters[Math.floor(Math.random() * characters.length)];
                    })
                    .join('')
            );

            if (iteration >= text.length) {
                clearInterval(interval);
            }

            iteration += 1 / 3;
        }, 30);
        return () => clearInterval(interval);
    }, [text]);

    useEffect(() => {
        const timeout = setTimeout(() => {
            scramble();
        }, delay);
        return () => clearTimeout(timeout);
    }, [scramble, delay]);

    return (
        <span 
            className="scramble-text"
            onMouseEnter={() => {
                if (!isHovered) {
                    setIsHovered(true);
                    scramble();
                    setTimeout(() => setIsHovered(false), duration);
                }
            }}
        >
            {displayValue}
        </span>
    );
};
