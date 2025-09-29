
'use client';

import { useState, useEffect, useRef } from 'react';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Product Manager at TechCorp",
      image: "https://readdy.ai/api/search-image?query=Professional%20businesswoman%20portrait%2C%20confident%20smile%2C%20modern%20office%20background%2C%20clean%20studio%20lighting%2C%20corporate%20headshot%20photography%2C%20professional%20attire&width=100&height=100&seq=client-1&orientation=squarish",
      review: "Chukka delivered an exceptional web application that exceeded our expectations. His attention to detail and technical expertise are outstanding.",
      accent: "#FF6B6B"
    },
    {
      id: 2,
      name: "Michael Chen",
      title: "CEO of StartupX",
      image: "https://readdy.ai/api/search-image?query=Professional%20businessman%20portrait%2C%20confident%20expression%2C%20modern%20office%20setting%2C%20clean%20studio%20lighting%2C%20corporate%20executive%20headshot%20photography%2C%20business%20suit&width=100&height=100&seq=client-2&orientation=squarish",
      review: "Working with Chukka was a game-changer for our startup. He brought our vision to life with incredible precision and creativity.",
      accent: "#4ECDC4"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      title: "Design Director at Creative Agency",
      image: "https://readdy.ai/api/search-image?query=Professional%20creative%20director%20portrait%2C%20artistic%20background%2C%20confident%20woman%2C%20modern%20studio%20lighting%2C%20creative%20industry%20professional%20headshot%20photography&width=100&height=100&seq=client-3&orientation=squarish",
      review: "The interactive experience Chukka created for our client was phenomenal. His 3D expertise and development skills are truly impressive.",
      accent: "#9B59B6"
    },
    {
      id: 4,
      name: "David Park",
      title: "CTO of InnovateTech",
      image: "https://readdy.ai/api/search-image?query=Professional%20technology%20executive%20portrait%2C%20modern%20tech%20office%20background%2C%20confident%20male%20professional%2C%20clean%20studio%20lighting%2C%20corporate%20CTO%20headshot%20photography&width=100&height=100&seq=client-4&orientation=squarish",
      review: "Chukka's technical knowledge and problem-solving abilities are exceptional. He delivered a complex project on time and within budget.",
      accent: "#F39C12"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex(prev => (prev + 1) % testimonials.length);
      }, 5000);
    } else if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  return (
    <section id="testimonials" className="py-20 px-6 relative overflow-hidden perspective-container" ref={sectionRef}>
      <div className="container mx-auto max-w-6xl">
        <div className={`text-center mb-20 ${isVisible ? 'fade-in-up-morph' : 'opacity-0'}`}>
          <h2 className="text-5xl font-bold text-white mb-6">
            What <span className="text-[#D8ECF8] animate-gradient-wave bg-gradient-to-r from-[#D8ECF8] via-blue-400 to-[#D8ECF8] bg-clip-text text-transparent">Clients</span> Say
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D8ECF8] to-transparent mx-auto mb-4 animate-gradient-wave"></div>
          <p className="text-xl text-white/60">Testimonials from satisfied clients worldwide</p>
        </div>

        <div className="relative">
          {/* Enhanced Testimonial Cards Container */}
          <div className="flex items-center justify-center relative h-96 perspective-container">
            {testimonials.map((testimonial, index) => {
              const isActive = index === currentIndex;
              const offset = index - currentIndex;
              const absOffset = Math.abs(offset);
              
              return (
                <div
                  key={testimonial.id}
                  className={`absolute w-full max-w-lg transition-all duration-1000 transform-gpu ${
                    isActive 
                      ? 'opacity-100 scale-100 z-30' 
                      : absOffset === 1
                      ? 'opacity-70 scale-90 z-20'
                      : absOffset === 2
                      ? 'opacity-30 scale-80 z-10'
                      : 'opacity-0 scale-75 z-0'
                  }`}
                  style={{
                    transform: `
                      translateX(${offset * 140}px) 
                      translateZ(${isActive ? 0 : -100 * absOffset}px)
                      scale(${isActive ? 1 : 0.9 - (absOffset * 0.1)})
                      rotateY(${offset * 15}deg)
                    `,
                    filter: isActive ? 'none' : `blur(${absOffset * 2}px)`
                  }}
                >
                  <div className={`relative bg-white/5 backdrop-blur-sm border rounded-3xl p-8 text-center transition-all duration-700 hover-lift-advanced ${
                    isActive 
                      ? `border-[${testimonial.accent}]/40 shadow-xl` 
                      : 'border-white/10'
                  }`} 
                  style={{
                    boxShadow: isActive 
                      ? `0 25px 50px ${testimonial.accent}20, inset 0 1px 0 ${testimonial.accent}30`
                      : '0 10px 25px rgba(0,0,0,0.1)'
                  }}>
                    
                    {/* Enhanced profile image */}
                    <div className="relative w-24 h-24 mx-auto mb-6">
                      <div 
                        className="absolute inset-0 rounded-full p-1 animate-gradient-wave"
                        style={{
                          background: `linear-gradient(45deg, ${testimonial.accent}, #D8ECF8)`
                        }}
                      >
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full rounded-full object-cover object-top"
                        />
                      </div>
                      {/* Enhanced glow effects */}
                      <div 
                        className="absolute inset-0 rounded-full blur-lg animate-advanced-pulse-glow"
                        style={{ backgroundColor: `${testimonial.accent}40` }}
                      />
                      <div 
                        className="absolute inset-0 rounded-full blur-xl animate-float-rotate"
                        style={{ backgroundColor: `${testimonial.accent}20` }}
                      />
                    </div>
                    
                    {/* Enhanced quote */}
                    <blockquote className="text-white/90 text-lg italic mb-6 leading-relaxed relative">
                      <span 
                        className="absolute -top-4 -left-4 text-4xl opacity-20"
                        style={{ color: testimonial.accent }}
                      >"</span>
                      {testimonial.review}
                      <span 
                        className="absolute -bottom-4 -right-4 text-4xl opacity-20"
                        style={{ color: testimonial.accent }}
                      >"</span>
                    </blockquote>
                    
                    {/* Enhanced client info */}
                    <div className="space-y-2">
                      <h4 className="text-white font-bold text-xl">{testimonial.name}</h4>
                      <p 
                        className="font-medium"
                        style={{ color: testimonial.accent }}
                      >
                        {testimonial.title}
                      </p>
                    </div>

                    {/* Floating particles for active card */}
                    {isActive && (
                      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
                        {Array.from({ length: 4 }).map((_, i) => (
                          <div
                            key={i}
                            className="absolute w-1 h-1 rounded-full animate-float-rotate"
                            style={{
                              backgroundColor: testimonial.accent,
                              left: `${20 + Math.random() * 60}%`,
                              top: `${20 + Math.random() * 60}%`,
                              animationDelay: `${i * 0.5}s`,
                              animationDuration: `${3 + i}s`
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Enhanced Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-8 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-white/5 hover:bg-[#D8ECF8]/10 backdrop-blur-sm border border-white/20 hover:border-[#D8ECF8]/40 rounded-full flex items-center justify-center transition-all duration-500 cursor-pointer hover-lift-advanced animate-float-rotate"
          >
            <i className="ri-arrow-left-line text-white hover:text-[#D8ECF8] text-xl w-6 h-6 flex items-center justify-center transition-colors duration-300"></i>
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-8 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-white/5 hover:bg-[#D8ECF8]/10 backdrop-blur-sm border border-white/20 hover:border-[#D8ECF8]/40 rounded-full flex items-center justify-center transition-all duration-500 cursor-pointer hover-lift-advanced animate-float-rotate"
            style={{ animationDelay: '1s' }}
          >
            <i className="ri-arrow-right-line text-white hover:text-[#D8ECF8] text-xl w-6 h-6 flex items-center justify-center transition-colors duration-300"></i>
          </button>
        </div>

        {/* Enhanced Dots Indicator */}
        <div className="flex justify-center items-center space-x-4 mt-16">
          {testimonials.map((testimonial, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`relative transition-all duration-500 cursor-pointer hover-lift-advanced ${
                index === currentIndex 
                  ? 'w-12 h-3' 
                  : 'w-3 h-3 hover:w-5'
              }`}
            >
              <div 
                className={`w-full h-full rounded-full transition-all duration-500 ${
                  index === currentIndex 
                    ? 'animate-gradient-wave' 
                    : 'bg-white/20 hover:bg-white/40'
                }`}
                style={{
                  background: index === currentIndex 
                    ? `linear-gradient(90deg, ${testimonial.accent}, #D8ECF8)` 
                    : undefined
                }}
              />
              {index === currentIndex && (
                <div 
                  className="absolute inset-0 rounded-full blur-md animate-advanced-pulse-glow"
                  style={{ backgroundColor: `${testimonial.accent}60` }}
                />
              )}
            </button>
          ))}
          
          {/* Auto-play indicator */}
          <div className="ml-6 flex items-center space-x-2">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="w-8 h-8 bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer"
            >
              <i className={`${isAutoPlaying ? 'ri-pause-line' : 'ri-play-line'} text-white/60 text-sm w-4 h-4 flex items-center justify-center`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced floating background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-advanced-twinkle"
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              background: `linear-gradient(45deg, ${testimonials[Math.floor(Math.random() * testimonials.length)].accent}40, transparent)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${Math.random() * 3 + 4}s`
            }}
          />
        ))}
      </div>
    </section>
  );
}
