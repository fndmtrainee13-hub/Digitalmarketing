'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function ProjectDetail() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const projectData = {
    title: "3D Portfolio Website",
    subtitle: "Immersive Digital Experience",
    description: "An innovative 3D portfolio website that pushes the boundaries of web design, featuring interactive Spline models, advanced animations, and immersive user experiences that captivate and engage visitors.",
    image: "https://readdy.ai/api/search-image?query=3D%20interactive%20website%20interface%2C%20futuristic%20design%2C%20dark%20theme%20with%20glowing%20elements%2C%20spline%203D%20models%2C%20modern%20portfolio%20layout%2C%20high-tech%20web%20application%20screenshot%2C%20immersive%20digital%20experience&width=800&height=600&seq=project-detail-2&orientation=landscape",
    techStack: ["Next.js", "Spline", "Three.js", "GSAP", "Framer Motion", "TypeScript", "Tailwind CSS", "WebGL"],
    features: [
      "Interactive 3D models and animations",
      "Smooth scroll-triggered animations", 
      "Immersive parallax effects",
      "WebGL-powered graphics",
      "Responsive 3D layouts",
      "Advanced gesture controls",
      "Performance-optimized rendering",
      "Cross-browser compatibility"
    ],
    challenges: [
      "Optimizing 3D performance across devices",
      "Creating seamless 3D-to-2D transitions",
      "Managing complex animation timelines",
      "Ensuring accessibility with 3D elements"
    ],
    solutions: [
      "Implemented LOD (Level of Detail) systems for 3D models",
      "Used intersection observers for smart animation triggers",
      "Created custom animation orchestration system",
      "Added fallback 2D versions for accessibility"
    ],
    results: [
      "95% visitor engagement increase", 
      "Award-winning design recognition",
      "60fps performance on mobile devices",
      "Featured in design showcases"
    ],
    liveUrl: "#",
    githubUrl: "#", 
    accent: "#61DAFB"
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-white hover:text-[#D8ECF8] transition-colors duration-300">
              Chukka <span className="text-[#D8ECF8]">Kumar Naidu</span>
            </Link>
            <Link 
              href="/#projects" 
              className="flex items-center space-x-2 px-6 py-3 bg-white/5 hover:bg-[#D8ECF8]/10 border border-white/20 hover:border-[#D8ECF8]/30 rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              <i className="ri-arrow-left-line w-4 h-4 flex items-center justify-center"></i>
              <span>Back to Projects</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative">
        <div className="container mx-auto max-w-6xl">
          <div className={`text-center mb-16 ${isVisible ? 'fade-in-up-morph' : 'opacity-0'}`}>
            <h1 className="text-6xl font-bold text-white mb-6">
              {projectData.title}
            </h1>
            <p className="text-2xl text-[#D8ECF8] mb-8">{projectData.subtitle}</p>
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              {projectData.description}
            </p>
          </div>

          <div className={`relative mb-20 ${isVisible ? 'scale-in-rotate stagger-1' : 'opacity-0'}`}>
            <div className="relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10">
              <img
                src={projectData.image}
                alt={projectData.title}
                className="w-full h-96 object-cover object-top hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div 
              className="absolute inset-0 rounded-3xl blur-2xl opacity-50 -z-10"
              style={{ backgroundColor: `${projectData.accent}20` }}
            ></div>
          </div>

          <div className={`flex justify-center space-x-6 mb-20 ${isVisible ? 'fade-in-up-morph stagger-2' : 'opacity-0'}`}>
            <a
              href={projectData.liveUrl}
              className="flex items-center space-x-3 bg-gradient-to-r from-[#D8ECF8] to-blue-400 text-black px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-[#D8ECF8]/40 transform hover:scale-105 transition-all duration-300 cursor-pointer whitespace-nowrap btn-glow-effect"
            >
              <span>View Live Site</span>
              <i className="ri-external-link-line w-5 h-5 flex items-center justify-center"></i>
            </a>
            <a
              href={projectData.githubUrl}
              className="flex items-center space-x-3 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-[#D8ECF8]/30 px-8 py-4 rounded-full font-semibold text-white hover:text-[#D8ECF8] transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              <span>View Code</span>
              <i className="ri-github-fill w-5 h-5 flex items-center justify-center"></i>
            </a>
          </div>
        </div>
      </section>

      {/* Rest of component structure similar to E-commerce with 3D-specific content */}
      <section className="py-20 px-6 border-t border-white/10">
        <div className="container mx-auto max-w-6xl">
          <div className={`flex justify-between items-center ${isVisible ? 'fade-in-up-morph stagger-9' : 'opacity-0'}`}>
            <Link 
              href="/projects/taskmanagement"
              className="flex items-center space-x-4 p-6 bg-white/5 hover:bg-white/8 border border-white/10 hover:border-[#D8ECF8]/30 rounded-2xl transition-all duration-500 cursor-pointer group hover-lift-advanced"
            >
              <i className="ri-arrow-left-line text-[#D8ECF8] text-xl w-6 h-6 flex items-center justify-center group-hover:-translate-x-1 transition-transform duration-300"></i>
              <div>
                <p className="text-white/60 text-sm">Previous Project</p>
                <p className="text-white font-semibold">Task Management App</p>
              </div>
            </Link>
            
            <Link 
              href="/projects/ecommerce"
              className="flex items-center space-x-4 p-6 bg-white/5 hover:bg-white/8 border border-white/10 hover:border-[#D8ECF8]/30 rounded-2xl transition-all duration-500 cursor-pointer group hover-lift-advanced"
            >
              <div className="text-right">
                <p className="text-white/60 text-sm">Next Project</p>
                <p className="text-white font-semibold">E-Commerce Platform</p>
              </div>
              <i className="ri-arrow-right-line text-[#D8ECF8] text-xl w-6 h-6 flex items-center justify-center group-hover:translate-x-1 transition-transform duration-300"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-advanced-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              opacity: Math.random() * 0.6 + 0.2
            }}
          />
        ))}
      </div>
    </div>
  );
}