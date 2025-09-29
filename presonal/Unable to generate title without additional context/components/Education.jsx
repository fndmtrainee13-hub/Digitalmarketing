import { useState, useEffect, useRef } from 'react';
import { GraduationCap, Award, BookOpen, Calendar } from 'lucide-react';

const Education = () => {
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

  const education = [
    {
      id: 1,
      degree: 'B.Sc. (Statistics, Data Analytics)',
      institution: 'Aditya Degree College',
      cgpa: '7.57',
      type: 'Bachelor\'s Degree',
      description: 'Comprehensive program focusing on statistical analysis, data analytics, and quantitative methods.',
      highlights: [
        'Strong foundation in statistical theory and applications',
        'Hands-on experience with data analysis techniques',
        'Academic project: AWS project implementation',
        'Coursework in probability, regression analysis, and data visualization'
      ],
      subjects: [
        'Statistical Methods',
        'Data Analysis',
        'Probability Theory',
        'Regression Analysis',
        'Data Visualization',
        'Research Methodology'
      ],
      project: {
        title: 'AWS Project',
        description: 'Academic project involving cloud computing and data analytics using AWS services'
      }
    },
    {
      id: 2,
      degree: 'Class XII (MPC)',
      institution: 'Sri Chaitanya Junior College',
      percentage: '68.4%',
      type: 'Higher Secondary',
      description: 'Mathematics, Physics, and Chemistry stream providing strong analytical and problem-solving foundation.',
      highlights: [
        'Strong mathematical foundation',
        'Analytical thinking and problem-solving skills',
        'Physics and chemistry knowledge supporting data science concepts',
        'Preparation for advanced statistical and analytical studies'
      ],
      subjects: [
        'Mathematics',
        'Physics',
        'Chemistry',
        'English',
        'Computer Science'
      ]
    }
  ];

  return (
    <section id="education" ref={sectionRef} className="py-20 section-bg particle-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-inter font-bold mb-4 text-white">
              Education & <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 bg-clip-text text-transparent">Learning</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-inter">
              Continuous learning journey in data science, analytics, and business intelligence
            </p>
          </div>

          {/* Education Timeline */}
          <div className="space-y-12">
            {education.map((edu, index) => (
              <div
                key={edu.id}
                className="glassmorphism p-6 rounded-2xl card-hover hover:scale-105 transition-all duration-500 border border-cyan-500/30 hover:border-cyan-400/60 shadow-lg hover:shadow-cyan-500/20"
                style={{ animationDelay: `${index * 300}ms` }}
              >
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mr-4">
                        <GraduationCap className="text-primary" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-inter font-semibold text-white">
                          {edu.degree}
                        </h3>
                        <h4 className="text-lg font-inter font-medium text-cyan-400 mb-2">
                          {edu.institution}
                        </h4>
                        <p className="text-sm text-gray-400 font-inter mb-4">
                          {edu.duration} • {edu.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 mb-4">
                      <span className="px-3 py-1 text-xs rounded-full bg-info/20 text-info border border-info/40 transition-all duration-300 font-inter">
                        {edu.type}
                      </span>
                      {edu.cgpa && (
                        <div className="flex items-center space-x-2">
                          <Award className="text-primary" size={16} />
                          <span className="text-text-muted font-inter">CGPA: <span className="text-primary font-semibold">{edu.cgpa}</span></span>
                        </div>
                      )}
                      {edu.percentage && (
                        <div className="flex items-center space-x-2">
                          <Award className="text-primary" size={16} />
                          <span className="text-text-muted font-inter">Score: <span className="text-primary font-semibold">{edu.percentage}</span></span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-300 leading-relaxed mb-4 font-inter">
                  {edu.description}
                </p>

                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Highlights */}
                  <div>
                    <h4 className="text-lg font-inter font-semibold text-text-primary mb-4 flex items-center">
                      <BookOpen className="mr-2 text-info" size={20} />
                      Key Highlights
                    </h4>
                    <ul className="space-y-3">
                      {edu.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <div className="absolute left-6 w-4 h-4 bg-cyan-400 rounded-full border-4 border-gray-900 shadow-lg shadow-cyan-400/50"></div>
                          <span className="text-sm text-gray-300 font-inter">
                            {highlight}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Subjects */}
                  <div>
                    <h5 className="text-sm font-inter font-semibold text-emerald-400 mb-2">
                      Key Subjects:
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {edu.subjects.map((subject, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 text-xs rounded-full glassmorphism border border-blue-400/50 text-blue-400 hover:scale-110 transition-all duration-300 cursor-pointer font-inter"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Academic Project */}
                {edu.project && (
                  <div className="mt-8 pt-6 border-t border-border">
                    <h4 className="text-lg font-inter font-semibold text-text-primary mb-3">
                      Academic Project
                    </h4>
                    <div className="glassmorphism p-4 rounded-xl">
                      <h5 className="font-inter font-semibold text-primary mb-2">{edu.project.title}</h5>
                      <p className="text-text-body text-sm font-inter">{edu.project.description}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Education Summary */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="text-center glassmorphism p-6 rounded-2xl card-hover hover:scale-110 transition-all duration-300 border border-border hover:border-primary/40">
              <div className="text-3xl font-inter font-bold text-primary mb-2">B.Sc.</div>
              <div className="text-text-muted font-inter">Statistics & Data Analytics</div>
            </div>
            <div className="text-center glassmorphism p-6 rounded-2xl card-hover hover:scale-110 transition-all duration-300 border border-border hover:border-info/40">
              <div className="text-3xl font-inter font-bold text-info mb-2">7.57</div>
              <div className="text-text-muted font-inter">CGPA</div>
            </div>
            <div className="text-center glassmorphism p-6 rounded-2xl card-hover hover:scale-110 transition-all duration-300 border border-border hover:border-accent/40">
              <div className="text-3xl font-inter font-bold text-accent mb-2">MPC</div>
              <div className="text-text-muted font-inter">Science Background</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

