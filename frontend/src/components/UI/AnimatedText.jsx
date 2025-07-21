import React, { useState, useEffect } from 'react';

const AnimatedText = ({ 
  text, 
  className = "", 
  delay = 0, 
  speed = 50,
  cursor = true 
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    let timeout;
    let currentIndex = 0;
    let blinkInterval;

    const startTyping = () => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
        timeout = setTimeout(startTyping, speed);
      } else {
        setIsTypingComplete(true);
        if (cursor) {
          // Blink cursor
          blinkInterval = setInterval(() => {
            setShowCursor(prev => !prev);
          }, 530);
        }
      }
    };

    const delayTimeout = setTimeout(startTyping, delay);

    return () => {
      clearTimeout(timeout);
      clearTimeout(delayTimeout);
      if (blinkInterval) {
        clearInterval(blinkInterval);
      }
    };
  }, [text, delay, speed, cursor]);

  return (
    <span className={className}>
      {displayedText}
      {cursor && isTypingComplete && (
        <span className={`inline-block w-0.5 h-6 ml-1 bg-cyan-400 ${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity duration-100`} />
      )}
    </span>
  );
};

export default AnimatedText;