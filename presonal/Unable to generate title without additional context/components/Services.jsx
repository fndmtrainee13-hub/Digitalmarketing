import { useState, useEffect, useRef } from 'react';
import { BarChart3, Brain, MessageSquare, TrendingUp, Megaphone, Clock, DollarSign, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Services = () => {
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

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      title: 'Data Analytics & Dashboards',
      icon: BarChart3,
      color: 'primary',
      deliverables: ['Interactive dashboards', 'Trend analyses', 'KPI reports'],
      stack: ['Python', 'Power BI', 'SQL', 'Pandas'],
      timeline: '1–2 weeks (data size dependent)',
      pricing: 'Per-project',
      description: 'Transform your raw data into actionable insights with comprehensive analytics and interactive visualizations.'
    },
    {
      title: 'Machine Learning Prototypes',
      icon: Brain,
      color: 'info',
      deliverables: ['Classification/regression models', 'Churn prediction', 'POC demos'],
      stack: ['Scikit-learn', 'TensorFlow', 'Keras', 'IBM Cloud', 'AWS'],
      timeline: '2–4 weeks',
      pricing: 'Per-project or milestone-based',
      description: 'Build reliable ML prototypes that solve real business problems with explainable and scalable solutions.'
    },
    {
      title: 'NLP & GenAI Solutions',
      icon: MessageSquare,
      color: 'accent',
      deliverables: ['RAG chatbots', 'Summarization tools', 'Sentiment analysis'],
      stack: ['Python', 'NLTK', 'Hugging Face', 'LangChain', 'AWS Lambda'],
      timeline: '2–3 weeks',
      pricing: 'Per-project',
      description: 'Leverage cutting-edge AI technologies to create intelligent conversational systems and text processing tools.'
    },
    {
      title: 'Digital Marketing Analytics',
      icon: TrendingUp,
      color: 'primary',
      deliverables: ['SEO audits', 'Backlink reports', 'Social campaign performance', 'Content strategy dashboards'],
      stack: ['GA', 'SEMrush', 'Ahrefs', 'Excel', 'Python'],
      timeline: '1–2 weeks per analysis',
      pricing: 'Fixed per audit/report',
      description: 'Optimize your digital presence with data-driven marketing insights and performance analytics.'
    },
    {
      title: 'End-to-End Marketing Campaigns',
      icon: Megaphone,
      color: 'info',
      deliverables: ['Keyword research', 'Content strategy', 'SEO optimization', 'Social posts', 'Analytics tracking'],
      stack: ['WordPress', 'Canva', 'GA', 'Meta Ads Manager'],
      timeline: 'Monthly retainer',
      pricing: 'Retainer',
      description: 'Complete marketing campaign management from strategy to execution with continuous optimization.',
      optional: true
    }
  ];

  return (
    <section id="services" ref={sectionRef} className="py-20 section-bg particle-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-inter font-bold mb-4 text-white">
              Services & <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 bg-clip-text text-transparent">Solutions</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-inter">
              Comprehensive data analytics and AI services tailored to your business needs
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={service.title}
                  className={`glassmorphism p-8 rounded-2xl card-hover hover:scale-105 transition-all duration-500 border border-cyan-500/30 hover:border-cyan-400/60 shadow-lg hover:shadow-cyan-500/20 ${service.optional ? 'opacity-90' : ''}`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center">
                      <div className={`w-12 h-12 rounded-xl bg-${service.color} bg-opacity-20 flex items-center justify-center mr-4`}>
                        <IconComponent className={`text-${service.color}`} size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-inter font-semibold text-white">
                          {service.title}
                        </h3>
                        {service.optional && (
                          <span className="text-xs text-text-muted bg-muted px-2 py-1 rounded-full font-inter">
                            Optional
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 mb-6 leading-relaxed font-inter">
                    {service.description}
                  </p>

                  {/* Deliverables */}
                  <div className="mb-6">
                    <h4 className="text-sm font-inter font-semibold text-cyan-400 mb-3 flex items-center">
                      <Wrench className="mr-2 text-cyan-400" size={16} />
                      Deliverables
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {service.deliverables.map((deliverable, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 text-xs rounded-full glassmorphism border border-cyan-400/50 text-cyan-400 hover:scale-110 transition-all duration-300 cursor-pointer font-inter"
                        >
                          {deliverable}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stack */}
                  <div className="mb-6">
                    <h4 className="text-sm font-inter font-semibold text-blue-400 mb-3">Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.stack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 text-xs rounded-full bg-gray-700/50 text-gray-300 hover:bg-blue-400/20 hover:text-blue-400 transition-all duration-300 cursor-pointer font-inter"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Timeline and Pricing */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                    <div>
                      <h4 className="text-sm font-inter font-semibold text-emerald-400 mb-2 flex items-center">
                        <Clock className="mr-2 text-emerald-400" size={16} />
                        Timeline
                      </h4>
                      <p className="text-sm text-gray-400 font-inter">{service.timeline}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-inter font-semibold text-emerald-400 mb-2 flex items-center">
                        <DollarSign className="mr-2 text-emerald-400" size={16} />
                        Pricing
                      </h4>
                      <p className="text-sm text-gray-400 font-inter">{service.pricing}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="text-center glassmorphism p-8 rounded-2xl hover:scale-105 transition-all duration-500 border border-emerald-500/30 hover:border-emerald-400/60 shadow-lg hover:shadow-emerald-500/20">
            <h3 className="text-2xl font-inter font-semibold text-emerald-400 mb-4">
              Ready to Transform Your Data?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto font-inter">
              Let's discuss how these services can help solve your specific business challenges 
              and unlock the potential of your data.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={scrollToContact}
                className="bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-500 text-white font-inter font-semibold px-8 py-3 rounded-xl hover:scale-110 hover:rotate-1 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 animate-gradient-x"
              >
                Get Started
              </Button>
              <Button
                variant="outline"
                onClick={scrollToContact}
                className="border-2 border-emerald-400 text-emerald-400 hover:bg-gradient-to-r hover:from-emerald-400 hover:to-cyan-400 hover:text-gray-900 px-8 py-3 rounded-xl hover:scale-110 hover:-rotate-1 transition-all duration-300 shadow-lg hover:shadow-emerald-400/50 font-inter"
              >
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

