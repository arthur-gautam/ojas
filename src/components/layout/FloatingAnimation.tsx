
'use client';

import React, { useEffect, useState } from 'react';
import { Flower } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FloatingItem {
  id: number;
  style: React.CSSProperties;
}

const FloatingAnimation = () => {
  const [items, setItems] = useState<FloatingItem[]>([]);

  useEffect(() => {
    const generateItems = () => {
      const newItems: FloatingItem[] = Array.from({ length: 25 }).map((_, i) => {
        const size = Math.random() * 25 + 15;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 10;
        const initialX = Math.random() * 100;
        const color = `hsla(${Math.random() * 40 + 190}, 70%, 80%, 0.7)`; // Shades of light blue

        return {
          id: i,
          style: {
            width: `${size}px`,
            height: `${size}px`,
            left: `${initialX}%`,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
            color: color,
          },
        };
      });
      setItems(newItems);
    };

    generateItems();
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden bg-background">
      <div className={cn('absolute inset-0 z-0')}>
        {items.map((item) => (
          <span key={item.id} style={item.style} className="floating-animation">
            <Flower className="w-full h-full" strokeWidth={1} />
          </span>
        ))}
      </div>
    </div>
  );
};

export default FloatingAnimation;
