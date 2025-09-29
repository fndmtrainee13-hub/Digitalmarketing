
'use client';

import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import GallerySection from '@/components/GallerySection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // Enhanced smooth scrolling for navigation links
    const handleSmoothScroll = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.hash) {
        e.preventDefault();
        const element = document.querySelector(target.hash);
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      }
    };

    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
      link.addEventListener('click', handleSmoothScroll);
    });

    return () => {
      links.forEach(link => {
        link.removeEventListener('click', handleSmoothScroll);
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">
      <Header />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      
      {/* Enhanced Background Light Spots with different layers */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Layer 1: Large twinkling stars */}
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={`large-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full animate-advanced-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${Math.random() * 3 + 4}s`,
              opacity: Math.random() * 0.8 + 0.2
            }}
          />
        ))}
        
        {/* Layer 2: Medium floating particles */}
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={`medium-${i}`}
            className="absolute w-0.5 h-0.5 bg-[#D8ECF8] rounded-full animate-float-rotate"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 2 + 3}s`,
              opacity: Math.random() * 0.6 + 0.3
            }}
          />
        ))}
        
        {/* Layer 3: Subtle gradient orbs */}
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={`orb-${i}`}
            className="absolute rounded-full animate-advanced-pulse-glow blur-xl"
            style={{
              width: Math.random() * 200 + 100 + 'px',
              height: Math.random() * 200 + 100 + 'px',
              background: `radial-gradient(circle, rgba(216, 236, 248, ${Math.random() * 0.1 + 0.05}) 0%, transparent 70%)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 4 + 6}s`
            }}
          />
        ))}

        {/* Layer 4: Animated constellation lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20" style={{ zIndex: -1 }}>
          {Array.from({ length: 15 }).map((_, i) => (
            <line
              key={`line-${i}`}
              x1={`${Math.random() * 100}%`}
              y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`}
              y2={`${Math.random() * 100}%`}
              stroke="rgba(216, 236, 248, 0.1)"
              strokeWidth="0.5"
              className="animate-advanced-pulse-glow"
              style={{
                animationDelay: `${i * 0.5}s`,
                animationDuration: '8s'
              }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
