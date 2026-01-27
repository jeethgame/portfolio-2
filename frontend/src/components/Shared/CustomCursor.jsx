import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Terminal, Play } from 'lucide-react';

const CustomCursor = () => {
    const [cursorVariant, setCursorVariant] = useState('default');
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const moveCursor = (e) => {
            mouseX.set(e.clientX - 16);
            mouseY.set(e.clientY - 16);

            // Check target for specific cursors
            const target = e.target;
            if (target.closest('code') || target.closest('pre')) {
                setCursorVariant('code');
            } else if (target.closest('button') || target.closest('a')) {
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
            className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[100] flex items-center justify-center mix-blend-difference"
            style={{ x: cursorX, y: cursorY }}
        >
            <motion.div
                className="w-full h-full rounded-full bg-white flex items-center justify-center text-black"
                animate={{
                    scale: cursorVariant === 'link' ? 1.5 : cursorVariant === 'code' ? 1.2 : 0.5,
                    borderRadius: cursorVariant === 'code' ? '4px' : '50%',
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 28 }}
            >
                {cursorVariant === 'code' && <Terminal size={14} />}
                {cursorVariant === 'link' && <Play size={0} className="hidden" />} {/* Example logic */}
            </motion.div>
        </motion.div>
    );
};

export default CustomCursor;
