
'use client';

import { useEffect, useRef, useState } from 'react';

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const skillsObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSkillsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    if (skillsRef.current) {
      skillsObserver.observe(skillsRef.current);
    }

    return () => {
      observer.disconnect();
      skillsObserver.disconnect();
    };
  }, []);

  const skills = [
    { icon: 'ri-html5-fill', name: 'HTML5', color: '#E34F26' },
    { icon: 'ri-css3-fill', name: 'CSS3', color: '#1572B6' },
    { icon: 'ri-javascript-fill', name: 'JavaScript', color: '#F7DF1E' },
    { icon: 'ri-reactjs-line', name: 'React', color: '#61DAFB' },
    { icon: 'ri-box-3-line', name: 'Spline', color: '#D8ECF8' }
  ];

  return (
    <section id="about" className="py-20 px-6 relative overflow-hidden perspective-container" ref={sectionRef}>
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left side - Image with advanced animations */}
          <div className={`relative transition-all duration-1200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className={`relative w-80 h-80 mx-auto ${isVisible ? 'parallax-slide-left' : ''}`}>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D8ECF8] to-blue-400 p-1 animate-advanced-glow">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#05060f] p-2">
                  <img
                    src="https://readdy.ai/api/search-image?query=Professional%20software%20developer%20portrait%2C%20clean%20modern%20studio%20lighting%2C%20confident%20expression%2C%20dark%20background%20with%20subtle%20blue%20accent%20lighting%2C%20high%20quality%20headshot%20photography%2C%20cinematic%20style%2C%20male%20developer%20in%20casual%20professional%20attire&width=400&height=400&seq=dev-portrait-1&orientation=squarish"
                    alt="Chukka Kumar Naidu"
                    className="w-full h-full rounded-full object-cover object-top hover:scale-110 transition-all duration-700 hover-lift-advanced"
                  />
                </div>
              </div>
              {/* Enhanced glow effects */}
              <div className="absolute inset-0 rounded-full bg-[#D8ECF8]/20 blur-2xl animate-float-rotate" />
              <div className="absolute inset-0 rounded-full bg-blue-400/10 blur-3xl animate-advanced-pulse-glow" style={{ animationDelay: '1s' }} />
            </div>
          </div>

          {/* Right side - Content with morphing animations */}
          <div className={`space-y-8 ${isVisible ? 'parallax-slide-right' : 'opacity-0'}`}>
            <div className={`${isVisible ? 'fade-in-up-morph stagger-1' : 'opacity-0'}`}>
              <h2 className="text-5xl font-bold text-white mb-6 relative">
                About <span className="text-[#D8ECF8] animate-gradient-wave bg-gradient-to-r from-[#D8ECF8] via-blue-400 to-[#D8ECF8] bg-clip-text text-transparent">Me</span>
                <div className="absolute -bottom-2 left-0 w-16 h-1 bg-gradient-to-r from-[#D8ECF8] to-blue-400 rounded-full animate-gradient-wave"></div>
              </h2>
              <div className={`space-y-4 ${isVisible ? 'fade-in-up-morph stagger-2' : 'opacity-0'}`}>
                <p className="text-lg text-white/80 leading-relaxed transform transition-all duration-700 hover:text-white/95">
                  I'm Chukka Kumar Naidu, a passionate full-stack developer with expertise in creating immersive digital experiences. I specialize in modern web technologies and 3D interactive design, bringing ideas to life through clean code and innovative solutions.
                </p>
                <p className="text-lg text-white/80 leading-relaxed transform transition-all duration-700 hover:text-white/95">
                  With years of experience in the industry, I've worked on diverse projects ranging from sleek web applications to complex interactive platforms, always pushing the boundaries of what's possible in digital design.
                </p>
              </div>
            </div>

            {/* Enhanced Skills with individual animations */}
            <div ref={skillsRef} className={`${isVisible ? 'fade-in-up-morph stagger-3' : 'opacity-0'}`}>
              <h3 className="text-2xl font-semibold text-white mb-6 relative">
                Skills & Technologies
                <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-[#D8ECF8] to-transparent rounded-full"></div>
              </h3>
              <div className="flex flex-wrap gap-4">
                {skills.map((skill, index) => (
                  <div
                    key={skill.name}
                    className={`flex items-center space-x-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-4 hover:bg-[#D8ECF8]/10 hover:border-[#D8ECF8]/30 transition-all duration-500 cursor-pointer transform hover-lift-advanced perspective-container ${
                      skillsVisible ? `scale-in-rotate stagger-${index + 4}` : 'opacity-0 scale-0'
                    }`}
                    style={{ 
                      borderColor: skillsVisible ? `${skill.color}20` : 'rgba(255,255,255,0.1)',
                      background: skillsVisible ? `linear-gradient(135deg, ${skill.color}10, rgba(255,255,255,0.05))` : 'rgba(255,255,255,0.05)'
                    }}
                  >
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center animate-float-rotate"
                      style={{ 
                        backgroundColor: `${skill.color}20`,
                        animationDelay: `${index * 0.5}s`
                      }}
                    >
                      <i 
                        className={`${skill.icon} text-2xl w-6 h-6 flex items-center justify-center animate-advanced-pulse-glow`}
                        style={{ color: skill.color, animationDelay: `${index * 0.3}s` }}
                      ></i>
                    </div>
                    <span className="text-white font-medium text-lg hover:text-[#D8ECF8] transition-colors duration-300">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional animated element */}
            <div className={`mt-8 ${isVisible ? 'fade-in-up-morph stagger-8' : 'opacity-0'}`}>
              <div className="p-6 bg-gradient-to-r from-white/5 to-[#D8ECF8]/5 rounded-2xl border border-white/10 hover:border-[#D8ECF8]/30 transition-all duration-500 hover-lift-advanced">
                <div className="flex items-center space-x-4 mb-3">
                  <div className="w-3 h-3 bg-[#D8ECF8] rounded-full animate-advanced-pulse-glow"></div>
                  <h4 className="text-white font-semibold">Currently Learning</h4>
                </div>
                <p className="text-white/70 text-sm">Exploring advanced WebGL techniques and AI-powered development tools to enhance user experiences.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#D8ECF8] rounded-full animate-advanced-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              opacity: Math.random() * 0.5 + 0.2
            }}
          />
        ))}
      </div>
    </section>
  );
}
