import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const MobileMenu = ({ isOpen, toggleMenu, menuItems }) => {
    const { theme } = useTheme();

    return (
        <>
            {/* Hamburger Button */}
            <motion.button
                onClick={toggleMenu}
                className="sm:hidden fixed z-40 p-2 rounded-lg"
                style={{
                    right: '20px',
                    backgroundColor: theme === 'dark' ? '#001a1a' : '#f5f5f5',
                    borderColor: theme === 'dark' ? '#00f3ff' : '#000000',
                    border: '2px solid',
                    color: theme === 'dark' ? '#00f3ff' : '#000000'
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Toggle mobile menu"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="sm:hidden fixed inset-0 z-30"
                        style={{
                            backgroundColor: theme === 'dark' ? 'rgba(0, 0, 0, 0.7)' : 'rgba(0, 0, 0, 0.5)'
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleMenu}
                    />
                )}
            </AnimatePresence>

            {/* Mobile Menu Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.nav
                        className="sm:hidden fixed right-0 top-0 bottom-0 z-40 p-6 w-64"
                        style={{
                            backgroundColor: theme === 'dark' ? '#0a0a0a' : '#ffffff',
                            boxShadow: theme === 'dark' ? '-4px 0 20px rgba(0, 243, 255, 0.2)' : '-4px 0 20px rgba(0,0,0,0.1)'
                        }}
                        initial={{ x: 300 }}
                        animate={{ x: 0 }}
                        exit={{ x: 300 }}
                        transition={{ type: 'spring', damping: 20 }}
                    >
                        <div className="mt-16 space-y-4">
                            {menuItems.map((item, idx) => (
                                <motion.a
                                    key={idx}
                                    href={item.href}
                                    className="block px-4 py-3 rounded-lg font-heading font-bold text-sm"
                                    style={{
                                        backgroundColor: theme === 'dark' ? '#1a1a2e' : '#f5f5f5',
                                        borderColor: item.color,
                                        border: '2px solid',
                                        color: theme === 'dark' ? '#ffffff' : '#000000'
                                    }}
                                    whileHover={{ scale: 1.05 }}
                                    onClick={toggleMenu}
                                >
                                    {item.label}
                                </motion.a>
                            ))}
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </>
    );
};
