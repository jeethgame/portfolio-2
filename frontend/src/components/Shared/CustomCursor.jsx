import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
    const [cursorVariant, setCursorVariant] = useState('default');
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    const springConfig = { damping: 30, stiffness: 800 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const moveCursor = (e) => {
            mouseX.set(e.clientX - 8);
            mouseY.set(e.clientY - 8);

            const target = e.target;
            if (target.closest('button') || target.closest('a')) {
                setCursorVariant('link');
            } else {
                setCursorVariant('default');
            }
        };

        window.addEventListener('mousemove', moveCursor);
        return () => window.removeEventListener('mousemove', moveCursor);
    }, [mouseX, mouseY]);

    return (
        <motion.div
            className="fixed top-0 left-0 w-4 h-4 pointer-events-none z-[10001] hidden sm:block"
            style={{ x: cursorX, y: cursorY }}
        >
            <motion.div
                className="w-full h-full border-2 border-foreground bg-accent"
                animate={{
                    scale: cursorVariant === 'link' ? 2.5 : 1,
                    rotate: cursorVariant === 'link' ? 45 : 0,
                    borderRadius: cursorVariant === 'link' ? '4px' : '2px',
                    boxShadow: cursorVariant === 'link' ? '2px 2px 0px 0px rgba(0,0,0,1)' : '0px 0px 0px 0px rgba(0,0,0,0)'
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 28 }}
            />
        </motion.div>
    );
};

export default CustomCursor;
