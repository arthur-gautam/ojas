
'use client';

import React from 'react';
import { cn } from '@/lib/utils';

const FloatingAnimation = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden bg-background">
      <div className={cn("absolute inset-0 surreal-gradient")}></div>
    </div>
  );
};

export default FloatingAnimation;
