"use client";

import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type AnimatedWrapperProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
};

export default function AnimatedWrapper({ children, className, delay = 0, threshold = 0.1 }: AnimatedWrapperProps) {
  const [ref, isVisible] = useIntersectionObserver({ threshold });

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-700 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
