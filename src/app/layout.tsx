
'use client';

import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { useEffect } from 'react';
import FloatingAnimation from '@/components/layout/FloatingAnimation';


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useEffect(() => {
    const sections = [
      'services',
      'stats',
      'process',
      'case-studies',
      'testimonials',
      'team',
      'blog',
      'faq',
      'contact',
      'home', // scroll back to top
    ];

    let currentSectionIndex = 0;
    
    const scrollNextSection = () => {
      if (currentSectionIndex < sections.length) {
        const sectionId = sections[currentSectionIndex];
        const sectionElement = document.getElementById(sectionId);
        
        if (sectionElement) {
          sectionElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        currentSectionIndex++;
      } else {
        // Reset to the beginning after the last section
        currentSectionIndex = 0;
        scrollNextSection();
      }
    };

    const interval = setInterval(scrollNextSection, 5000);

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <html lang="en" className="!scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <link 
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          <FloatingAnimation />
          {children}
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
