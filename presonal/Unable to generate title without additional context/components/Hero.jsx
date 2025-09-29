import { useState, useEffect } from 'react';
import { ChevronDown, Download, Mail, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const techIcons = [
    { name: 'Python', icon: '🐍', color: 'hover:text-yellow-400 hover:glow-yellow' },
    { name: 'SQL', icon: '🗃️', color: 'hover:text-blue-400 hover:glow-blue' },
    { name: 'Power BI', icon: '📊', color: 'hover:text-orange-400 hover:glow-orange' },
    { name: 'Scikit-learn', icon: '🤖', color: 'hover:text-green-400 hover:glow-green' },
    { name: 'TensorFlow', icon: '🧠', color: 'hover:text-purple-400 hover:glow-purple' },
    { name: 'IBM Cloud', icon: '☁️', color: 'hover:text-cyan-400 hover:glow-cyan' },
    { name: 'AWS', icon: '🌐', color: 'hover:text-red-400 hover:glow-red' },
    { name: 'LangChain', icon: '🔗', color: 'hover:text-pink-400 hover:glow-pink' }
  ];

  const valueProps = [
    {
      title: 'Business-first analytics',
      description: 'Translating data into clear business narratives and actionable insights',
      icon: '📈'
    },
    {
      title: 'Reliable ML prototypes',
      description: 'Building explainable, production-ready machine learning solutions',
      icon: '⚙️'
    },
    {
      title: 'GenAI + agentic workflows',
      description: 'Implementing cutting-edge AI solutions with RAG and agent frameworks',
      icon: '🚀'
    }
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center particle-bg relative overflow-hidden py-20">
      {/* Professional Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-accent/15 to-primary/15 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full filter blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="text-center space-y-8">
          {/* Main Hero Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Greeting */}
            <div className="mb-6">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-inter font-medium text-blue-400 block mb-2">
                Hello, I'm
              </span>
            </div>
            
            {/* Name */}
            <h1 className="text-4xl sm:text-6xl lg:text-8xl font-inter font-bold mb-8 leading-tight">
              <span className="text-white drop-shadow-2xl">
                CHUKKA KUMAR NAIDU
              </span>
            </h1>
            
            {/* Tagline */}
            <div className="mb-8">
              <p className="text-lg sm:text-xl lg:text-2xl font-inter font-medium mb-6 leading-relaxed">
                <span className="text-gray-200">Turning </span>
                <span className="text-cyan-400 font-semibold">data</span>
                <span className="text-gray-200"> into </span>
                <span className="text-emerald-400 font-semibold">decisions</span>
                <span className="text-gray-200">: analytics, ML prototypes, and GenAI</span>
              </p>
              
              <p className="text-lg sm:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-inter">
                Data analytics professional blending marketing context with cloud-first machine learning. 
                Specializing in translating data into clear business narratives, building decision-ready dashboards, 
                and prototyping reliable, explainable ML solutions.
              </p>
            </div>
          </div>

          {/* CTAs */}
          <div className={`flex flex-col sm:flex-row gap-6 justify-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '0.3s' }}>
            <Button
              onClick={() => scrollToSection('contact')}
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-inter font-semibold px-10 py-4 text-lg rounded-xl hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/30 focus:ring-2 focus:ring-cyan-400/50"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get in Touch
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollToSection('portfolio')}
              className="border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-gray-900 font-inter font-semibold px-10 py-4 text-lg rounded-xl hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-emerald-400/30 focus:ring-2 focus:ring-emerald-400/50"
            >
              View Projects
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                // Replace with your actual CV file path
                const link = document.createElement('a');
                link.href = '/cv/Kumar-Naidu-CV.pdf';
                link.download = 'Kumar-Naidu-CV.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              className="border-2 border-gray-400 text-gray-300 hover:bg-gray-400 hover:text-gray-900 font-inter font-semibold px-10 py-4 text-lg rounded-xl hover:scale-105 transition-all duration-300 shadow-lg focus:ring-2 focus:ring-gray-400/50"
            >
              <Download className="mr-2 h-5 w-5" />
              Download CV
            </Button>
          </div>

          {/* Tech Stack */}
          <div className={`mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '0.5s' }}>
            <h3 className="text-xl font-inter font-semibold text-text-primary mb-8">Tech Stack & Tools</h3>
            <div className="flex flex-wrap justify-center gap-3 max-w-6xl mx-auto">
              {techIcons.map((tech, index) => (
                <div
                  key={tech.name}
                  className="glassmorphism px-4 py-2 rounded-lg hover:scale-105 transition-all duration-300 cursor-pointer group border border-border hover:border-primary/30 focus:ring-2 focus:ring-primary/50"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  tabIndex={0}
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-xl group-hover:scale-110 transition-transform duration-300">{tech.icon}</span>
                    <span className="text-sm font-inter font-medium text-text-body group-hover:text-text-primary transition-colors duration-300 whitespace-nowrap">{tech.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Value Props */}
          <div className={`grid md:grid-cols-3 gap-8 mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '0.7s' }}>
            {valueProps.map((prop, index) => (
              <div
                key={prop.title}
                className="glassmorphism p-8 rounded-2xl hover:scale-105 transition-all duration-300 cursor-pointer group border border-border hover:border-primary/30 focus:ring-2 focus:ring-primary/50"
                style={{ animationDelay: `${index * 0.2}s` }}
                tabIndex={0}
              >
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">{prop.icon}</div>
                <h3 className="text-xl font-inter font-semibold text-text-primary mb-4 group-hover:text-primary transition-colors duration-300">
                  {prop.title}
                </h3>
                <p className="text-text-body leading-relaxed group-hover:text-text-secondary transition-colors duration-300 font-inter">
                  {prop.description}
                </p>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className={`flex justify-center space-x-8 mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '0.9s' }}>
            <a
              href="https://github.com/KumarNaiduChukka"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-primary hover:scale-125 transition-all duration-300 p-4 rounded-full glassmorphism hover:shadow-lg hover:shadow-primary/20 focus:ring-2 focus:ring-primary/50"
              aria-label="GitHub Profile"
            >
              <Github size={32} />
            </a>
            <a
              href="https://linkedin.com/in/kumarnaiduchukka"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent hover:scale-125 transition-all duration-300 p-4 rounded-full glassmorphism hover:shadow-lg hover:shadow-accent/20 focus:ring-2 focus:ring-accent/50"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={32} />
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '1s' }}>
            <button
              onClick={() => scrollToSection('about')}
              className="animate-bounce text-text-muted hover:text-primary hover:scale-110 transition-all duration-300 p-4 rounded-full glassmorphism hover:shadow-lg hover:shadow-primary/20 focus:ring-2 focus:ring-primary/50"
              aria-label="Scroll to About section"
            >
              <ChevronDown size={40} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

