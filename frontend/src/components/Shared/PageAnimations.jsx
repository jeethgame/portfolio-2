import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const PageTransition = ({ children }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
            {children}
        </motion.div>
    );
};

export const LoadingSkeleton = ({ width = '100%', height = '20px', count = 3 }) => {
    return (
        <div className="space-y-3">
            {[...Array(count)].map((_, i) => (
                <motion.div
                    key={i}
                    className="rounded-lg bg-gray-300 dark:bg-gray-700"
                    style={{ width, height }}
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                />
            ))}
        </div>
    );
};

export const AnimatedSpinner = ({ size = 40 }) => {
    return (
        <motion.div
            style={{ width: size, height: size }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="border-4 border-gray-300 border-t-blue-500 rounded-full"
        />
    );
};
