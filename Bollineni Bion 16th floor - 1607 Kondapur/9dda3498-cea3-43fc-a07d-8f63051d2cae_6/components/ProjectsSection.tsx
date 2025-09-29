
'use client';

import { useEffect, useRef, useState } from 'react';

export default function ProjectsSection() {
  const [visibleProjects, setVisibleProjects] = useState<number[]>([]);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A modern, responsive e-commerce platform with real-time inventory management and seamless checkout experience.",
      image: "https://readdy.ai/api/search-image?query=Modern%20e-commerce%20website%20interface%2C%20clean%20design%2C%20product%20grid%20layout%2C%20shopping%20cart%20functionality%2C%20mobile%20responsive%20design%2C%20professional%20web%20application%20screenshot%2C%20dark%20theme%20with%20blue%20accents&width=600&height=400&seq=project-1&orientation=landscape",
      techStack: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "/projects/ecommerce",
      accent: "#E34F26"
    },
    {
      id: 2,
      title: "3D Portfolio Website",
      description: "An immersive 3D portfolio website featuring interactive elements, smooth animations, and engaging user experience.",
      image: "https://readdy.ai/api/search-image?query=3D%20interactive%20website%20interface%2C%20futuristic%20design%2C%20dark%20theme%20with%20glowing%20elements%2C%20spline%203D%20models%2C%20modern%20portfolio%20layout%2C%20high-tech%20web%20application%20screenshot&width=600&height=400&seq=project-2&orientation=landscape",
      techStack: ["Next.js", "Spline", "Three.js", "GSAP"],
      link: "/projects/portfolio3d",
      accent: "#61DAFB"
    },
    {
      id: 3,
      title: "Task Management App",
      description: "A comprehensive task management application with team collaboration features, real-time updates, and intuitive design.",
      image: "https://readdy.ai/api/search-image?query=Task%20management%20application%20interface%2C%20kanban%20board%20layout%2C%20project%20management%20dashboard%2C%20team%20collaboration%20tools%2C%20clean%20modern%20UI%20design%2C%20productivity%20app%20screenshot&width=600&height=400&seq=project-3&orientation=landscape",
      techStack: ["Vue.js", "Firebase", "Tailwind CSS", "PWA"],
      link: "/projects/taskmanagement",
      accent: "#4FC08D"
    },
    {
      id: 4,
      title: "AI-Powered Dashboard",
      description: "An advanced analytics dashboard with AI-driven insights, real-time data visualization, and predictive analytics.",
      image: "https://readdy.ai/api/search-image?query=AI%20analytics%20dashboard%20interface%2C%20data%20visualization%20charts%2C%20modern%20dark%20theme%20dashboard%2C%20business%20intelligence%20platform%2C%20real-time%20metrics%20display%2C%20professional%20admin%20panel%20screenshot&width=600&height=400&seq=project-4&orientation=landscape",
      techStack: ["React", "Python", "TensorFlow", "D3.js"],
      link: "/projects/ai-dashboard",
      accent: "#FF6B6B"
    }
  ];

  useEffect(() => {
    const observers = projects.map((_, index) => {
      return new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleProjects(prev => [...prev.filter(id => id !== index), index]);
          }
        },
        { threshold: 0.2 }
      );
    });

    projectRefs.current.forEach((ref, index) => {
      if (ref && observers[index]) {
        observers[index].observe(ref);
      }
    });

    return () => {
      observers.forEach(observer => observer.disconnect());
    };
  }, []);

  return (
    <section id="projects" className="py-20 px-6 relative overflow-hidden perspective-container">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-white mb-6 fade-in-up-morph">
            Featured <span className="text-[#D8ECF8] animate-gradient-wave bg-gradient-to-r from-[#D8ECF8] via-blue-400 to-[#D8ECF8] bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D8ECF8] to-transparent mx-auto mb-4 animate-gradient-wave"></div>
          <p className="text-xl text-white/60 fade-in-up-morph stagger-1">Showcasing my latest work and achievements</p>
        </div>

        <div className="space-y-32">
          {projects.map((project, index) => {
            const isVisible = visibleProjects.includes(index);
            const isEven = index % 2 === 0;
            const isHovered = hoveredProject === index;

            return (
              <div
                key={project.id}
                ref={el => projectRefs.current[index] = el}
                className={`project-card grid md:grid-cols-2 gap-16 items-center relative ${ 
                  isEven ? '' : 'md:grid-flow-col-dense'
                }`}
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Animated background glow */}
                <div 
                  className="absolute inset-0 rounded-3xl blur-3xl transition-all duration-1000 pointer-events-none"
                  style={{ 
                    background: isHovered ? `radial-gradient(circle at center, ${project.accent}20, transparent)` : 'transparent',
                    transform: isHovered ? 'scale(1.2)' : 'scale(0.8)',
                    opacity: isHovered ? 1 : 0
                  }}
                />

                {/* Image with enhanced animations */}
                <div className={`${isEven ? 'md:order-1' : 'md:order-2'} relative z-10`}>
                  <div className={`relative group transition-all duration-1200 transform-gpu ${ 
                    isVisible 
                      ? 'opacity-100 translate-x-0 scale-100' 
                      : `opacity-0 ${isEven ? 'translate-x-24 scale-95' : '-translate-x-24 scale-95'}`
                  } ${isEven ? 'parallax-slide-right' : 'parallax-slide-left'}`}>
                    <div className="relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#D8ECF8]/30 transition-all duration-700 hover-lift-advanced">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-80 object-cover object-top group-hover:scale-110 transition-transform duration-1000"
                      />
                      
                      {/* Enhanced overlay with morphing effect */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700">
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/60" />
                      </div>
                      
                      {/* Floating View Project Button */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700">
                        <a
                          href={project.link}
                          className="bg-gradient-to-r from-[#D8ECF8] to-blue-400 text-black px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-[#D8ECF8]/40 transform hover:scale-110 transition-all duration-500 whitespace-nowrap cursor-pointer btn-glow-effect animate-elastic-bounce"
                          style={{ animationDelay: '0.3s' }}
                        >
                          <span className="flex items-center space-x-2">
                            <span>View Project</span>
                            <i className="ri-external-link-line w-4 h-4 flex items-center justify-center"></i>
                          </span>
                        </a>
                      </div>

                      {/* Corner accent */}
                      <div 
                        className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-all duration-700"
                        style={{
                          background: `linear-gradient(135deg, ${project.accent}40, transparent)`,
                          clipPath: 'polygon(100% 0%, 0% 0%, 100% 100%)'
                        }}
                      />
                    </div>
                    
                    {/* Enhanced glow effects */}
                    <div 
                      className="absolute inset-0 rounded-3xl blur-2xl opacity-0 group-hover:opacity-70 transition-all duration-700 -z-10"
                      style={{ backgroundColor: `${project.accent}30` }}
                    />
                    <div className="absolute inset-0 rounded-3xl bg-[#D8ECF8]/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-20" />
                  </div>
                </div>

                {/* Content with enhanced typography */}
                <div className={`space-y-8 ${isEven ? 'md:order-2' : 'md:order-1'} relative z-10`}>
                  <div className={`transition-all duration-1200 delay-300 transform-gpu ${ 
                    isVisible 
                      ? 'opacity-100 translate-x-0' 
                      : `opacity-0 ${isEven ? '-translate-x-24' : 'translate-x-24'}`
                  } ${isEven ? 'parallax-slide-left' : 'parallax-slide-right'}`}>

                    <div className="relative">
                      <h3 className="text-4xl font-bold text-white mb-6 relative">
                        {project.title}
                        <div 
                          className="absolute -bottom-2 left-0 h-1 rounded-full animate-gradient-wave"
                          style={{ 
                            width: '60%',
                            background: `linear-gradient(90deg, ${project.accent}, #D8ECF8)`
                          }}
                        />
                      </h3>
                    </div>

                    <p className="text-lg text-white/85 leading-relaxed mb-8 transform hover:text-white transition-all duration-300">
                      {project.description}
                    </p>

                    {/* Enhanced Tech Stack */}
                    <div className="mb-10">
                      <h4 className="text-white font-semibold mb-4 flex items-center">
                        <div 
                          className="w-2 h-2 rounded-full mr-3 animate-advanced-pulse-glow"
                          style={{ backgroundColor: project.accent }}
                        />
                        Technologies Used:
                      </h4>
                      <div className="flex flex-wrap gap-3">
                        {project.techStack.map((tech, techIndex) => (
                          <span
                            key={tech}
                            className={`px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl text-sm text-white/90 hover:bg-[#D8ECF8]/10 hover:border-[#D8ECF8]/30 transition-all duration-500 cursor-pointer hover-lift-advanced scale-in-rotate`}
                            style={{
                              animationDelay: `${800 + techIndex * 150}ms`,
                              borderColor: isHovered ? `${project.accent}40` : 'rgba(255,255,255,0.2)'
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Enhanced View Project Button */}
                    <div className={`transition-all duration-700 ${ 
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`} style={{ transitionDelay: '1000ms' }}>
                      <a
                        href={project.link}
                        className="inline-flex items-center space-x-3 bg-gradient-to-r from-[#D8ECF8] to-blue-400 text-black px-10 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-[#D8ECF8]/40 transform hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer whitespace-nowrap btn-glow-effect relative overflow-hidden"
                      >
                        <span>View Project</span>
                        <i className="ri-external-link-line w-5 h-5 flex items-center justify-center transform group-hover:translate-x-1 transition-transform duration-300"></i>
                        
                        {/* Animated background */}
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-[#D8ECF8] opacity-0 hover:opacity-100 transition-opacity duration-300 -z-10" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Enhanced floating elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float-rotate"
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              background: `linear-gradient(45deg, #D8ECF8${Math.floor(Math.random() * 90 + 10).toString(16)}, transparent)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 3 + 3}s`
            }}
          />
        ))}
      </div>
    </section>
  );
}
