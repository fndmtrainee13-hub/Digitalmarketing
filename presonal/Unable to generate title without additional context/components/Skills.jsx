import { useState, useEffect, useRef } from 'react';
import { Code, BarChart3, Brain, Cloud, Users, Lightbulb } from 'lucide-react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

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

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const skillCategories = [
    {
      title: 'Core Technical Skills',
      icon: Code,
      color: 'primary',
      skills: [
        'Python', 'SQL', 'Pandas', 'NumPy'
      ]
    },
    {
      title: 'Data Visualization & BI',
      icon: BarChart3,
      color: 'info',
      skills: [
        'Power BI', 'Matplotlib', 'Seaborn'
      ]
    },
    {
      title: 'Machine Learning & AI',
      icon: Brain,
      color: 'accent',
      skills: [
        'Scikit-learn', 'TensorFlow', 'Keras', 'RAG models', 'Agent AI', 'NLP (NLTK, tokenizers)'
      ]
    },
    {
      title: 'Cloud Platforms',
      icon: Cloud,
      color: 'primary',
      skills: [
        'IBM Cloud', 'AWS (S3, Lambda)'
      ]
    },
    {
      title: 'Automation & Tools',
      icon: Lightbulb,
      color: 'info',
      skills: [
        'Streamlit', 'OpenCV', 'Excel'
      ]
    }
  ];

  const marketingSkills = [
    'SEO', 'SMM (Facebook, Instagram, LinkedIn)', 'Content Strategy', 'Campaign Management',
    'Google Analytics & Reporting', 'Backlinking', 'Keyword Research', 'Email Marketing basics'
  ];

  const softSkills = [
    'Data storytelling', 'Stakeholder communication', 'Problem-solving', 
    'Cross-functional collaboration', 'Experimentation/iterative learning'
  ];

  return (
    <section id="skills" ref={sectionRef} className="py-20 section-bg-alt particle-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-inter font-bold mb-4 text-white">
              Skills & <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 bg-clip-text text-transparent">Expertise</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-inter">
              A comprehensive toolkit for modern data analytics and AI solutions
            </p>
          </div>

          {/* Technical Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {skillCategories.map((category, categoryIndex) => {
              const IconComponent = category.icon;
              return (
                <div
                  key={category.title}
                  className="glassmorphism p-6 rounded-2xl card-hover hover:scale-105 transition-all duration-500 border border-cyan-500/30 hover:border-cyan-400/60 shadow-lg hover:shadow-cyan-500/20"
                  style={{ animationDelay: `${categoryIndex * 200}ms` }}
                >
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-${category.color}/20 flex items-center justify-center mr-4`}>
                      <IconComponent className={`text-${category.color}`} size={24} />
                    </div>
                    <h3 className="text-lg font-inter font-semibold text-white">
                      {category.title}
                    </h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-sm rounded-full glassmorphism border border-cyan-400/50 text-cyan-400 hover:scale-110 transition-all duration-300 cursor-pointer hover:bg-cyan-400/20 font-inter"
                        style={{ animationDelay: `${(categoryIndex * 200) + (skillIndex * 50)}ms` }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Marketing Skills */}
          <div className="glassmorphism p-8 rounded-2xl card-hover hover:scale-105 transition-all duration-500 border border-blue-500/30 hover:border-blue-400/60 shadow-lg hover:shadow-blue-500/20 mb-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-xl bg-info/20 flex items-center justify-center mr-4">
                <Users className="text-info" size={24} />
              </div>
              <h3 className="text-2xl font-inter font-semibold text-blue-400">
                Digital Marketing Skills
              </h3>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {marketingSkills.map((skill, index) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm rounded-full glassmorphism border border-blue-400/50 text-blue-400 hover:scale-110 transition-all duration-300 cursor-pointer hover:bg-blue-400/20 font-inter"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="glassmorphism p-8 rounded-2xl card-hover hover:scale-105 transition-all duration-500 border border-emerald-500/30 hover:border-emerald-400/60 shadow-lg hover:shadow-emerald-500/20">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mr-4">
                <Lightbulb className="text-accent" size={24} />
              </div>
              <h3 className="text-2xl font-inter font-semibold text-emerald-400">
                Soft Skills
              </h3>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill, index) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm rounded-full glassmorphism border border-emerald-400/50 text-emerald-400 hover:scale-110 transition-all duration-300 cursor-pointer hover:bg-emerald-400/20 font-inter"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Skill Highlights */}
          <div className="mt-12 text-center">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="glassmorphism p-6 rounded-2xl card-hover hover:scale-110 transition-all duration-300 border border-border hover:border-primary/40">
                <div className="text-3xl font-inter font-bold text-primary hover:animate-pulse cursor-default mb-2">15+</div>
                <div className="text-text-muted font-inter">Technical Tools</div>
              </div>
              <div className="glassmorphism p-6 rounded-2xl card-hover hover:scale-110 transition-all duration-300 border border-border hover:border-info/40">
                <div className="text-3xl font-inter font-bold text-info hover:animate-pulse cursor-default mb-2">8+</div>
                <div className="text-text-muted font-inter">Marketing Skills</div>
              </div>
              <div className="glassmorphism p-6 rounded-2xl card-hover hover:scale-110 transition-all duration-300 border border-border hover:border-accent/40">
                <div className="text-3xl font-inter font-bold text-accent hover:animate-pulse cursor-default mb-2">5+</div>
                <div className="text-text-muted font-inter">Soft Skills</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

