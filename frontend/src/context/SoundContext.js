import React, { createContext, useState, useContext, useEffect } from 'react';

const SoundContext = createContext();

export const SoundProvider = ({ children }) => {
    const [isMuted, setIsMuted] = useState(true); // Default to muted

    const toggleMute = () => setIsMuted(prev => !prev);

    const playSound = (freq, type = 'sine', duration = 0.05, vol = 0.1) => {
        if (isMuted) return;
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;

            const audioCtx = new AudioContext();
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();

            oscillator.type = type;
            oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);

            // Smooth decay
            gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);

            oscillator.start();
            oscillator.stop(audioCtx.currentTime + duration);
        } catch (e) {
            console.error("Audio play failed", e);
        }
    };

    const playClick = () => playSound(800, 'sine', 0.05, 0.1);
    const playHover = () => playSound(150, 'triangle', 0.1, 0.05); // Low freq thrum

    return (
        <SoundContext.Provider value={{ isMuted, toggleMute, playClick, playHover }}>
            {children}
        </SoundContext.Provider>
    );
};

export const useSound = () => useContext(SoundContext);
