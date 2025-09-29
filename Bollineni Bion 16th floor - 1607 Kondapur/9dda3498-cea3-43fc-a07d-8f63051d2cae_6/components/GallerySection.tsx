
'use client';

import { useState, useEffect, useRef } from 'react';

export default function GallerySection() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const galleryItems = [
    {
      id: 1,
      title: "UI/UX Design",
      image: "https://readdy.ai/api/search-image?query=Modern%20UI%20UX%20design%20mockup%2C%20mobile%20app%20interface%2C%20clean%20minimal%20design%2C%20user%20experience%20design%2C%20professional%20design%20portfolio%20piece%2C%20colorful%20gradient%20interface&width=400&height=500&seq=gallery-1&orientation=portrait",
      category: "Design",
      accent: "#FF6B6B"
    },
    {
      id: 2,
      title: "Web Development",
      image: "https://readdy.ai/api/search-image?query=Web%20development%20code%20editor%20interface%2C%20modern%20development%20environment%2C%20clean%20code%20structure%2C%20programming%20workspace%2C%20developer%20tools%20screenshot%2C%20dark%20theme%20coding&width=500&height=400&seq=gallery-2&orientation=landscape",
      category: "Development",
      accent: "#4ECDC4"
    },
    {
      id: 3,
      title: "3D Animation",
      image: "https://readdy.ai/api/search-image?query=3D%20animation%20render%2C%20futuristic%203D%20scene%2C%20abstract%20geometric%20shapes%2C%20digital%20art%20visualization%2C%20modern%203D%20graphics%2C%20spline%20design%20elements&width=400&height=600&seq=gallery-3&orientation=portrait",
      category: "3D",
      accent: "#45B7D1"
    },
    {
      id: 4,
      title: "Brand Identity",
      image: "https://readdy.ai/api/search-image?query=Brand%20identity%20design%20mockup%2C%20logo%20design%20presentation%2C%20corporate%20branding%20materials%2C%20professional%20brand%20guideline%2C%20modern%20typography%20design%2C%20business%20card%20mockup&width=500&height=350&seq=gallery-4&orientation=landscape",
      category: "Branding",
      accent: "#F7931E"
    },
    {
      id: 5,
      title: "Mobile App",
      image: "https://readdy.ai/api/search-image?query=Mobile%20app%20interface%20design%2C%20smartphone%20mockup%2C%20modern%20mobile%20UI%2C%20app%20design%20showcase%2C%20user%20interface%20mobile%20application%2C%20sleek%20app%20design&width=300&height=600&seq=gallery-5&orientation=portrait",
      category: "Mobile",
      accent: "#9B59B6"
    },
    {
      id: 6,
      title: "Dashboard Design",
      image: "https://readdy.ai/api/search-image?query=Dashboard%20interface%20design%2C%20admin%20panel%20layout%2C%20data%20visualization%20dashboard%2C%20business%20analytics%20interface%2C%20modern%20web%20application%20dashboard%2C%20clean%20UI%20design&width=600&height=400&seq=gallery-6&orientation=landscape",
      category: "Web",
      accent: "#2ECC71"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" className="py-20 px-6 relative overflow-hidden perspective-container" ref={sectionRef}>
      <div className="container mx-auto max-w-7xl">
        <div className={`text-center mb-20 ${isVisible ? 'fade-in-up-morph' : 'opacity-0'}`}>
          <h2 className="text-5xl font-bold text-white mb-6">
            Creative <span className="text-[#D8ECF8] animate-gradient-wave bg-gradient-to-r from-[#D8ECF8] via-blue-400 to-[#D8ECF8] bg-clip-text text-transparent">Gallery</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D8ECF8] to-transparent mx-auto mb-4 animate-gradient-wave"></div>
          <p className="text-xl text-white/60">A showcase of my design and development work</p>
        </div>

        {/* Enhanced Gallery Grid with Masonry Layout */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#D8ECF8]/30 transition-all duration-700 cursor-pointer break-inside-avoid hover-lift-advanced ${
                isVisible 
                  ? `morph-card stagger-${index + 1}` 
                  : 'opacity-0 scale-90'
              }`}
              style={{ 
                aspectRatio: index % 3 === 0 ? '3/4' : index % 3 === 1 ? '5/4' : '3/5',
                animationDelay: `${index * 200}ms`
              }}
              onClick={() => setSelectedImage(item.image)}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-1000"
              />
              
              {/* Enhanced overlay with gradient morphing */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <div 
                  className="absolute inset-0 animate-gradient-wave"
                  style={{
                    background: `linear-gradient(135deg, 
                      ${item.accent}60 0%, 
                      ${item.accent}20 25%, 
                      transparent 50%, 
                      black/40 75%, 
                      black/80 100%)`
                  }}
                />
              </div>
              
              {/* Enhanced content overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-700">
                <div className="space-y-3">
                  <span 
                    className="inline-block px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm border animate-advanced-pulse-glow"
                    style={{ 
                      backgroundColor: `${item.accent}20`,
                      borderColor: `${item.accent}40`,
                      color: item.accent
                    }}
                  >
                    {item.category}
                  </span>
                  <h3 className="text-xl font-bold text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                    {item.title}
                  </h3>
                </div>
              </div>
              
              {/* Floating view icon with enhanced animation */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-0 group-hover:scale-100 rotate-180 group-hover:rotate-0 animate-elastic-bounce">
                <i className="ri-eye-line text-white text-lg w-5 h-5 flex items-center justify-center"></i>
              </div>

              {/* Animated corner elements */}
              <div className="absolute top-0 left-0 w-8 h-8 opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div 
                  className="w-full h-1 animate-gradient-wave"
                  style={{ backgroundColor: item.accent }}
                />
                <div 
                  className="w-1 h-8 animate-gradient-wave"
                  style={{ backgroundColor: item.accent, animationDelay: '0.2s' }}
                />
              </div>
              
              {/* Dynamic glow effect */}
              <div 
                className="absolute inset-0 rounded-3xl blur-2xl opacity-0 group-hover:opacity-60 transition-all duration-700 -z-10 animate-advanced-pulse-glow"
                style={{ backgroundColor: `${item.accent}30` }}
              />

              {/* Particle effect on hover */}
              {hoveredItem === item.id && (
                <div className="absolute inset-0 pointer-events-none">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 rounded-full animate-float-rotate"
                      style={{
                        backgroundColor: item.accent,
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${i * 0.2}s`,
                        animationDuration: '2s'
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Enhanced Fullscreen Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-scale-in"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-full morph-card">
            <img
              src={selectedImage}
              alt="Gallery item"
              className="max-w-full max-h-full object-contain rounded-2xl animate-advanced-glow"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-14 h-14 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer hover-lift-advanced animate-elastic-bounce"
            >
              <i className="ri-close-line text-white text-2xl w-6 h-6 flex items-center justify-center"></i>
            </button>
          </div>
        </div>
      )}

      {/* Enhanced floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-advanced-twinkle"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              background: `linear-gradient(45deg, #D8ECF8${Math.floor(Math.random() * 90 + 10).toString(16)}, transparent)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${Math.random() * 4 + 4}s`
            }}
          />
        ))}
      </div>
    </section>
  );
}
