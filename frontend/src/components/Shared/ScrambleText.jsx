import React, { useState, useEffect, useCallback } from 'react';

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';

export const ScrambleText = ({ text, delay = 0, duration = 800, trigger = false }) => {
    const [displayValue, setDisplayValue] = useState(text);
    const [isAnimating, setIsAnimating] = useState(false);

    const scramble = useCallback(() => {
        if (isAnimating) return;
        setIsAnimating(true);
        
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
                setIsAnimating(false);
            }

            iteration += 1 / 2;
        }, 30);
    }, [text, isAnimating]);

    // Initial scramble on mount
    useEffect(() => {
        const timeout = setTimeout(scramble, delay);
        return () => clearTimeout(timeout);
    }, [delay]); // Only on mount

    // Trigger scramble when 'trigger' prop becomes true
    useEffect(() => {
        if (trigger) {
            scramble();
        }
    }, [trigger, scramble]);

    return (
        <span 
            className="scramble-text"
            onMouseEnter={scramble}
        >
            {displayValue}
        </span>
    );
};
