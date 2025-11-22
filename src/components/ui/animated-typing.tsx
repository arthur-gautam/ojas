"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedTypingProps {
  text: string;
  className?: string;
  typingSpeed?: number;
  delay?: number;
}

export default function AnimatedTyping({ text, className, typingSpeed = 100, delay = 0 }: AnimatedTypingProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    setDisplayedText('');
    const startTyping = setTimeout(() => {
      let i = 0;
      const intervalId = setInterval(() => {
        if (i < text.length) {
          setDisplayedText(prev => prev + text.charAt(i));
          i++;
        } else {
          setIsTyping(false);
          clearInterval(intervalId);
        }
      }, typingSpeed);
      return () => clearInterval(intervalId);
    }, delay);
    return () => clearTimeout(startTyping);
  }, [text, typingSpeed, delay]);

  return (
    <span className={cn('relative', className)}>
      {displayedText}
      {isTyping && (
        <span className="absolute right-[-2px] top-0 bottom-0 w-[2px] bg-current animate-pulse"></span>
      )}
    </span>
  );
}
