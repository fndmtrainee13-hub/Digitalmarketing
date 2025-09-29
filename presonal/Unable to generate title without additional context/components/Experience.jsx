import { useState, useEffect, useRef } from 'react';
import { Calendar, MapPin, ExternalLink, ChevronRight } from 'lucide-react';

const Experience = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState(null);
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

  const experiences = [
    {
      id: 1,
      title: 'Digital Marketing Analyst (Intern)',
      company: 'ForestNation',
      location: 'Hyderabad',
      period: 'Jun 2025 - Sep 2025',
      type: 'Internship',
      description: 'Connected analytics to campaign outcomes and content strategy; built KPI dashboards',
      responsibilities: [
        'Analyzed digital marketing campaign performance and ROI',
        'Built comprehensive KPI dashboards for campaign tracking',
        'Connected analytics insights to content strategy optimization',
        'Collaborated with marketing team to improve campaign outcomes',
        'Developed reporting frameworks for stakeholder communication'
      ],
      tools: ['Google Analytics', 'Power BI', 'Excel', 'Python'],
      achievements: [
        'Improved campaign efficiency by identifying key performance drivers',
        'Streamlined reporting process reducing manual work by 40%',
        'Provided actionable insights that influenced content strategy decisions'
      ]
    },
    {
      id: 2,
      title: 'ML/Data Intern',
      company: 'IBM Cloud (via Edunet Foundation)',
      location: 'Remote',
      period: 'Jul 2025 - Aug 2025',
      type: 'Internship',
      description: 'Hands-on across ML lifecycle: EDA, feature engineering, model evaluation, lightweight deployment patterns',
      responsibilities: [
        'Conducted comprehensive Exploratory Data Analysis (EDA)',
        'Performed feature engineering and data preprocessing',
        'Built and evaluated machine learning models',
        'Implemented lightweight deployment patterns',
        'Worked with IBM watsonx platform for ML operations'
      ],
      tools: ['Python', 'Scikit-learn', 'TensorFlow/Keras', 'IBM watsonx'],
      achievements: [
        'Successfully completed end-to-end ML project lifecycle',
        'Gained hands-on experience with enterprise ML platforms',
        'Developed expertise in model evaluation and deployment strategies'
      ]
    }
  ];

  return (
    <section id="experience" ref={sectionRef} className="py-20 section-bg particle-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-inter font-bold mb-4 text-white">
              Professional <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 bg-clip-text text-transparent">Experience</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-inter">
              Building expertise through hands-on experience in data analytics and digital marketing
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-emerald-400"></div>

            {/* Experience Items */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={exp.id}
                  className="relative flex items-start"
                  style={{ animationDelay: `${index * 300}ms` }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 w-4 h-4 bg-cyan-400 rounded-full border-4 border-gray-900 shadow-lg shadow-cyan-400/50"></div>

                  {/* Content */}
                  <div className="ml-20 w-full">
                    <div className="glassmorphism p-6 rounded-2xl card-hover hover:scale-105 transition-all duration-500 border border-cyan-500/30 hover:border-cyan-400/60 shadow-lg hover:shadow-cyan-500/20">
                      {/* Header */}
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                        <div>
                          <h3 className="text-xl font-inter font-semibold text-white">
                            {exp.role}
                          </h3>
                          <h4 className="text-lg font-inter font-medium text-cyan-400 mb-2">
                            {exp.company}
                          </h4>
                          <p className="text-sm text-gray-400 font-inter mb-4">
                            {exp.duration} • {exp.location}
                          </p>
                        </div>

                        <button
                          onClick={() => setSelectedExperience(selectedExperience === exp.id ? null : exp.id)}
                          className="mt-4 lg:mt-0 flex items-center space-x-2 text-info hover:text-primary transition-all duration-300 hover:scale-110 font-inter"
                        >
                          <span>View Details</span>
                          <ChevronRight 
                            size={16} 
                            className={`transition-transform duration-300 ${selectedExperience === exp.id ? 'rotate-90' : ''}`}
                          />
                        </button>
                      </div>

                      {/* Description */}
                      <p className="text-gray-300 leading-relaxed mb-4 font-inter">
                        {exp.description}
                      </p>

                      {/* Tools */}
                      <div className="mb-6">
                        <h4 className="text-sm font-inter font-semibold text-text-secondary mb-3">Tools & Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.tools.map((tool, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 text-xs rounded-full glassmorphism border border-blue-400/50 text-blue-400 hover:scale-110 transition-all duration-300 cursor-pointer font-inter"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Expanded Details */}
                      {selectedExperience === exp.id && (
                        <div className="border-t border-border pt-6 space-y-6 animate-in slide-in-from-top duration-300">
                          {/* Responsibilities */}
                          <div>
                            <h4 className="text-lg font-inter font-semibold text-text-primary mb-3">
                              Key Responsibilities
                            </h4>
                            <ul className="space-y-2">
                              {exp.responsibilities.map((responsibility, idx) => (
                                <li key={idx} className="flex items-start space-x-3">
                                  <div className="w-2 h-2 bg-info rounded-full mt-2 flex-shrink-0"></div>
                                  <span className="text-text-body font-inter">{responsibility}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Achievements */}
                          <div>
                            <h5 className="text-sm font-inter font-semibold text-emerald-400 mb-2">
                              Key Achievements:
                            </h5>
                            <ul className="space-y-2">
                              {exp.achievements.map((achievement, idx) => (
                                <li key={idx} className="flex items-start space-x-3">
                                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                                  <span className="text-text-body font-inter">{achievement}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Stats */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="text-center glassmorphism p-6 rounded-2xl card-hover">
              <div className="text-3xl font-inter font-bold text-primary mb-2">2</div>
              <div className="text-text-muted font-inter">Internships Completed</div>
            </div>
            <div className="text-center glassmorphism p-6 rounded-2xl card-hover">
              <div className="text-3xl font-inter font-bold text-info mb-2">4+</div>
              <div className="text-text-muted font-inter">Months Experience</div>
            </div>
            <div className="text-center glassmorphism p-6 rounded-2xl card-hover">
              <div className="text-3xl font-inter font-bold text-accent mb-2">2</div>
              <div className="text-text-muted font-inter">Industry Domains</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

