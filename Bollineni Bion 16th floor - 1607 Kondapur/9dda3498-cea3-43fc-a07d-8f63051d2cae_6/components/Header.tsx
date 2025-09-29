'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-black/20 backdrop-blur-md border-b border-white/10' 
        : 'bg-transparent'
    }`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-white hover:text-[#D8ECF8] transition-colors">
            CKN
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-white/80 hover:text-[#D8ECF8] transition-colors font-medium">About</a>
            <a href="#projects" className="text-white/80 hover:text-[#D8ECF8] transition-colors font-medium">Projects</a>
            <a href="#gallery" className="text-white/80 hover:text-[#D8ECF8] transition-colors font-medium">Gallery</a>
            <a href="#testimonials" className="text-white/80 hover:text-[#D8ECF8] transition-colors font-medium">Testimonials</a>
            <a href="#contact" className="text-white/80 hover:text-[#D8ECF8] transition-colors font-medium">Contact</a>
          </div>

          <button className="md:hidden text-white">
            <i className="ri-menu-line text-2xl"></i>
          </button>
        </div>
      </nav>
    </header>
  );
}