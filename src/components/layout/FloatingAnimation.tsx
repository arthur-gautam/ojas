
'use client';

import React, { useState, useEffect } from 'react';
import { Leaf, Flower } from 'lucide-react';

type FloatingItem = {
  id: number;
  style: React.CSSProperties;
  type: 'leaf' | 'flower';
};

const FloatingAnimation = () => {
  const [items, setItems] = useState<FloatingItem[]>([]);

  useEffect(() => {
    const generatedItems: FloatingItem[] = [];
    for (let i = 0; i < 25; i++) {
      const size = Math.random() * 40 + 10; // size between 10px and 50px
      const left = Math.random() * 100; // random horizontal position
      const animationDuration = Math.random() * 15 + 10; // duration between 10s and 25s
      const animationDelay = Math.random() * 10; // delay up to 10s
      const color = `hsla(${Math.random() * 360}, 70%, 70%, 0.7)`;
      const type = Math.random() > 0.5 ? 'leaf' : 'flower';

      generatedItems.push({
        id: i,
        style: {
          width: `${size}px`,
          height: `${size}px`,
          left: `${left}%`,
          animationDuration: `${animationDuration}s`,
          animationDelay: `${animationDelay}s`,
          color: color,
        },
        type,
      });
    }
    setItems(generatedItems);
  }, []);

  return (
    <div className="floating-animation fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
      {items.map(item => (
        <span key={item.id} style={item.style}>
          {item.type === 'leaf' ? (
            <Leaf className="w-full h-full" strokeWidth={1} />
          ) : (
            <Flower className="w-full h-full" strokeWidth={1} />
          )}
        </span>
      ))}
    </div>
  );
};

export default FloatingAnimation;
