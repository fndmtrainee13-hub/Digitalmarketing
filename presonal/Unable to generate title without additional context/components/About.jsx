import { useState, useEffect, useRef } from 'react';
import { MapPin, Clock, Target, Zap, Search, CheckCircle, RotateCcw } from 'lucide-react';

const About = () => {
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

  const workProcess = [
    { icon: Search, label: 'Discover', description: 'Understanding business needs and data landscape' },
    { icon: Target, label: 'Analyze', description: 'Deep dive into data patterns and insights' },
    { icon: Zap, label: 'Build', description: 'Developing robust solutions and prototypes' },
    { icon: CheckCircle, label: 'Validate', description: 'Testing and ensuring solution reliability' },
    { icon: Clock, label: 'Explain', description: 'Communicating results with clear narratives' },
    { icon: RotateCcw, label: 'Iterate', description: 'Continuous improvement and optimization' }
  ];

  const focusAreas = [
    'Analytics storytelling',
    'KPI dashboards',
    'Explainable ML',
    'GenAI/RAG/agentic workflows'
  ];

  const tooling = [
    'Python, SQL, Pandas, NumPy',
    'Power BI, Matplotlib, Seaborn',
    'Scikit-learn, TensorFlow/Keras, NLTK',
    'IBM Cloud, AWS (S3, Lambda), Streamlit'
  ];

  const details = [
    { label: 'Location', value: 'Hyderabad, India' },
    { label: 'Experience', value: '2+ Years' },
    { label: 'Availability', value: 'Full-time' },
    { label: 'Languages', value: 'English, Telugu, Hindi' }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 section-bg particle-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-inter font-bold mb-4 text-white">
              About <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 bg-clip-text text-transparent">Me</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-inter">
              Data analytics professional with a passion for turning complex data into clear, actionable business insights
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Bio and Details */}
            <div className="space-y-8">
              {/* Bio */}
              <div className="glassmorphism p-8 rounded-2xl card-hover hover:scale-[1.02] transition-all duration-500 border border-border hover:border-primary/30">
                <h3 className="text-2xl font-inter font-semibold text-cyan-400 mb-4">
                  Who I Am
                </h3>
                <p className="text-gray-300 leading-relaxed mb-6 font-inter">
                  Kumar is an emerging data analytics professional blending marketing context with cloud-first machine learning. 
                  He has interned at ForestNation (digital marketing analytics) and IBM Cloud via Edunet Foundation 
                  (end-to-end ML lifecycle: EDA, feature engineering, model evaluation, and lightweight deployment).
                </p>
              </div>

              {/* Location and Details */}
              <div className="glassmorphism p-8 rounded-2xl card-hover hover:scale-[1.02] transition-all duration-500 border border-border hover:border-primary/30">
                <h3 className="text-2xl font-inter font-semibold text-text-primary mb-6">
                  Details
                </h3>
                <div className="space-y-4">
                  {details.map((detail, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <span className="text-gray-400 font-inter">{detail.label}:</span>
                      <span className="text-gray-200 font-inter font-medium">{detail.value}</span>
                    </div>
                  ))}
                  
                  <div>
                    <h4 className="text-lg font-inter font-semibold text-emerald-400 mb-3">Key Details</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {focusAreas.map((area, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mr-4">
                            <span className="text-2xl">{area.icon}</span>
                          </div>
                          <div>
                            <h4 className="text-lg font-inter font-semibold text-white">{area.title}</h4>
                            <p className="text-gray-300 font-inter">{area.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-inter font-semibold text-text-primary mb-3">Tooling</h4>
                    <div className="space-y-2">
                      {tooling.map((tool, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          <span className="text-sm font-inter text-text-body hover:text-accent transition-colors duration-300">{tool}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - How I Work */}
            <div className="glassmorphism p-8 rounded-2xl card-hover hover:scale-[1.02] transition-all duration-500 border border-border hover:border-primary/30">
              <h3 className="text-2xl font-inter font-semibold text-text-primary mb-6">
                How I Work
              </h3>
              <p className="text-text-body mb-8 font-inter">
                My approach to data analytics and ML projects follows a structured yet flexible methodology 
                that ensures reliable, explainable, and impactful solutions.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {workProcess.map((step, index) => {
                  const IconComponent = step.icon;
                  return (
                    <div
                      key={step.label}
                      className="text-center group hover:scale-110 transition-all duration-300 cursor-pointer"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="w-16 h-16 mx-auto mb-4 bg-muted/20 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-all duration-300 border border-border group-hover:border-primary/50">
                        <IconComponent className="text-primary group-hover:scale-110 transition-transform duration-300" size={24} />
                      </div>
                      <h4 className="font-inter font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors duration-300">
                        {step.label}
                      </h4>
                      <p className="text-sm font-inter text-text-body group-hover:text-text-secondary transition-colors duration-300">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Stats */}
              <div className="mt-8 pt-8 border-t border-border">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-inter font-bold text-primary hover:scale-110 transition-transform duration-300 cursor-default">7+</div>
                    <div className="text-sm font-inter text-text-muted">Projects</div>
                  </div>
                  <div>
                    <div className="text-2xl font-inter font-bold text-info hover:scale-110 transition-transform duration-300 cursor-default">15+</div>
                    <div className="text-sm font-inter text-text-muted">Tools</div>
                  </div>
                  <div>
                    <div className="text-2xl font-inter font-bold text-accent hover:scale-110 transition-transform duration-300 cursor-default">5</div>
                    <div className="text-sm font-inter text-text-muted">Categories</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

