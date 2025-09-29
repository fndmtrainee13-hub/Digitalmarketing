'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function ProjectDetail() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const projectData = {
    title: "E-Commerce Platform",
    subtitle: "Modern Shopping Experience",
    description: "A comprehensive e-commerce platform built with cutting-edge technologies, featuring real-time inventory management, secure payment processing, and an intuitive user interface designed for maximum conversion rates.",
    image: "https://readdy.ai/api/search-image?query=Modern%20e-commerce%20website%20interface%2C%20clean%20design%2C%20product%20grid%20layout%2C%20shopping%20cart%20functionality%2C%20mobile%20responsive%20design%2C%20professional%20web%20application%20screenshot%2C%20dark%20theme%20with%20blue%20accents%2C%20detailed%20view&width=800&height=600&seq=project-detail-1&orientation=landscape",
    techStack: ["React", "Node.js", "MongoDB", "Stripe", "Redux", "Express", "JWT", "Cloudinary"],
    features: [
      "Real-time inventory management",
      "Secure payment processing with Stripe",
      "Advanced product filtering and search",
      "User authentication and profiles",
      "Shopping cart and wishlist functionality",
      "Order tracking and history",
      "Admin dashboard for management",
      "Responsive design for all devices"
    ],
    challenges: [
      "Implementing real-time inventory updates across multiple users",
      "Optimizing database queries for large product catalogs", 
      "Creating a seamless checkout experience",
      "Ensuring security for payment processing"
    ],
    solutions: [
      "Used WebSocket connections for real-time inventory sync",
      "Implemented database indexing and caching strategies",
      "Designed intuitive multi-step checkout flow",
      "Integrated Stripe's secure payment APIs with proper validation"
    ],
    results: [
      "40% increase in conversion rates",
      "99.9% uptime with optimized performance",
      "50% reduction in cart abandonment",
      "Successful handling of 10,000+ concurrent users"
    ],
    liveUrl: "#",
    githubUrl: "#",
    accent: "#E34F26"
  };

  const galleryImages = [
    "https://readdy.ai/api/search-image?query=E-commerce%20homepage%20design%2C%20modern%20product%20showcase%2C%20clean%20layout%20with%20shopping%20features%2C%20professional%20web%20interface&width=600&height=400&seq=gallery-ecom-1&orientation=landscape",
    "https://readdy.ai/api/search-image?query=Shopping%20cart%20interface%2C%20checkout%20process%20design%2C%20payment%20form%20layout%2C%20e-commerce%20user%20experience&width=600&height=400&seq=gallery-ecom-2&orientation=landscape",
    "https://readdy.ai/api/search-image?query=Product%20detail%20page%20design%2C%20product%20images%20gallery%2C%20product%20information%20layout%2C%20e-commerce%20item%20view&width=600&height=400&seq=gallery-ecom-3&orientation=landscape",
    "https://readdy.ai/api/search-image?query=E-commerce%20admin%20dashboard%2C%20inventory%20management%20interface%2C%20sales%20analytics%20charts%2C%20business%20management%20panel&width=600&height=400&seq=gallery-ecom-4&orientation=landscape"
  ];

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

          {/* Main Image */}
          <div className={`relative mb-20 ${isVisible ? 'scale-in-rotate stagger-1' : 'opacity-0'}`}>
            <div className="relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10">
              <img
                src={projectData.image}
                alt={projectData.title}
                className="w-full h-96 object-cover object-top hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            <div 
              className="absolute inset-0 rounded-3xl blur-2xl opacity-50 -z-10"
              style={{ backgroundColor: `${projectData.accent}20` }}
            ></div>
          </div>

          {/* Project Actions */}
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

      {/* Content Sections */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-20">
            {/* Tech Stack */}
            <div className={`${isVisible ? 'parallax-slide-left stagger-3' : 'opacity-0'}`}>
              <h2 className="text-3xl font-bold text-white mb-8 relative">
                Technologies Used
                <div 
                  className="absolute -bottom-2 left-0 w-20 h-1 rounded-full"
                  style={{ backgroundColor: projectData.accent }}
                ></div>
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {projectData.techStack.map((tech, index) => (
                  <div
                    key={tech}
                    className={`p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-[#D8ECF8]/5 hover:border-[#D8ECF8]/30 transition-all duration-500 cursor-pointer hover-lift-advanced scale-in-rotate`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <span className="text-white font-medium">{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className={`${isVisible ? 'parallax-slide-right stagger-4' : 'opacity-0'}`}>
              <h2 className="text-3xl font-bold text-white mb-8 relative">
                Key Features
                <div 
                  className="absolute -bottom-2 left-0 w-20 h-1 rounded-full"
                  style={{ backgroundColor: projectData.accent }}
                ></div>
              </h2>
              <div className="space-y-4">
                {projectData.features.map((feature, index) => (
                  <div
                    key={index}
                    className={`flex items-start space-x-4 p-4 bg-white/3 backdrop-blur-sm rounded-2xl hover:bg-white/5 transition-all duration-300 fade-in-up-morph`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div 
                      className="w-2 h-2 rounded-full mt-3 animate-advanced-pulse-glow"
                      style={{ backgroundColor: projectData.accent }}
                    ></div>
                    <span className="text-white/80 leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className={`text-4xl font-bold text-white text-center mb-16 ${isVisible ? 'fade-in-up-morph stagger-5' : 'opacity-0'}`}>
            Project Gallery
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className={`relative group overflow-hidden rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#D8ECF8]/30 transition-all duration-700 cursor-pointer hover-lift-advanced morph-card`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <img
                  src={image}
                  alt={`Project screenshot ${index + 1}`}
                  className="w-full h-64 object-cover object-top group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Challenges */}
            <div className={`${isVisible ? 'fade-in-up-morph stagger-6' : 'opacity-0'}`}>
              <h3 className="text-2xl font-bold text-white mb-6 relative">
                Challenges
                <div 
                  className="absolute -bottom-2 left-0 w-16 h-1 rounded-full"
                  style={{ backgroundColor: projectData.accent }}
                ></div>
              </h3>
              <div className="space-y-4">
                {projectData.challenges.map((challenge, index) => (
                  <div key={index} className="p-4 bg-white/3 backdrop-blur-sm rounded-2xl">
                    <p className="text-white/80 text-sm leading-relaxed">{challenge}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Solutions */}
            <div className={`${isVisible ? 'fade-in-up-morph stagger-7' : 'opacity-0'}`}>
              <h3 className="text-2xl font-bold text-white mb-6 relative">
                Solutions
                <div 
                  className="absolute -bottom-2 left-0 w-16 h-1 rounded-full"
                  style={{ backgroundColor: projectData.accent }}
                ></div>
              </h3>
              <div className="space-y-4">
                {projectData.solutions.map((solution, index) => (
                  <div key={index} className="p-4 bg-white/3 backdrop-blur-sm rounded-2xl">
                    <p className="text-white/80 text-sm leading-relaxed">{solution}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Results */}
            <div className={`${isVisible ? 'fade-in-up-morph stagger-8' : 'opacity-0'}`}>
              <h3 className="text-2xl font-bold text-white mb-6 relative">
                Results
                <div 
                  className="absolute -bottom-2 left-0 w-16 h-1 rounded-full"
                  style={{ backgroundColor: projectData.accent }}
                ></div>
              </h3>
              <div className="space-y-4">
                {projectData.results.map((result, index) => (
                  <div 
                    key={index} 
                    className="p-4 rounded-2xl"
                    style={{ backgroundColor: `${projectData.accent}10`, borderLeft: `4px solid ${projectData.accent}` }}
                  >
                    <p className="text-white font-medium text-sm">{result}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Project Navigation */}
      <section className="py-20 px-6 border-t border-white/10">
        <div className="container mx-auto max-w-6xl">
          <div className={`flex justify-between items-center ${isVisible ? 'fade-in-up-morph stagger-9' : 'opacity-0'}`}>
            <Link 
              href="/projects/portfolio3d"
              className="flex items-center space-x-4 p-6 bg-white/5 hover:bg-white/8 border border-white/10 hover:border-[#D8ECF8]/30 rounded-2xl transition-all duration-500 cursor-pointer group hover-lift-advanced"
            >
              <i className="ri-arrow-left-line text-[#D8ECF8] text-xl w-6 h-6 flex items-center justify-center group-hover:-translate-x-1 transition-transform duration-300"></i>
              <div>
                <p className="text-white/60 text-sm">Previous Project</p>
                <p className="text-white font-semibold">3D Portfolio Website</p>
              </div>
            </Link>
            
            <Link 
              href="/projects/taskmanagement"
              className="flex items-center space-x-4 p-6 bg-white/5 hover:bg-white/8 border border-white/10 hover:border-[#D8ECF8]/30 rounded-2xl transition-all duration-500 cursor-pointer group hover-lift-advanced"
            >
              <div className="text-right">
                <p className="text-white/60 text-sm">Next Project</p>
                <p className="text-white font-semibold">Task Management App</p>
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
              animationDuration: `${Math.random() * 3 + 4}s`,
              opacity: Math.random() * 0.6 + 0.2
            }}
          />
        ))}
      </div>
    </div>
  );
}