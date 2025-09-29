import { useState, useEffect, useRef } from 'react';
import { Github, ExternalLink, Calendar, Code, Database, BarChart3, Brain, Globe, Zap, Star, Eye, GitBranch } from 'lucide-react';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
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

  const projects = [
    {
      id: 1,
      title: 'Customer Churn Prediction System',
      category: 'machine-learning',
      description: 'End-to-end ML pipeline for predicting customer churn using advanced analytics and feature engineering.',
      longDescription: 'Developed a comprehensive customer churn prediction system using machine learning algorithms. The project involved extensive EDA, feature engineering, model selection, and deployment strategies. Achieved 89% accuracy with ensemble methods.',
      image: '/api/placeholder/600/400',
      technologies: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib', 'Streamlit', 'SQL'],
      features: [
        'Automated data preprocessing pipeline',
        'Feature importance analysis',
        'Multiple ML algorithms comparison',
        'Interactive dashboard for predictions',
        'Real-time model monitoring'
      ],
      metrics: {
        accuracy: '89%',
        precision: '87%',
        recall: '91%',
        f1Score: '89%'
      },
      githubUrl: 'https://github.com/kumarnaidu/churn-prediction',
      liveUrl: 'https://churn-predictor-demo.streamlit.app',
      status: 'completed',
      featured: true,
      date: 'Aug 2024'
    },
    {
      id: 2,
      title: 'Sales Analytics Dashboard',
      category: 'analytics',
      description: 'Interactive Power BI dashboard providing comprehensive sales insights and KPI tracking for business decision-making.',
      longDescription: 'Created a comprehensive sales analytics dashboard using Power BI with advanced DAX calculations, custom visualizations, and automated reporting features. Integrated multiple data sources and implemented real-time data refresh.',
      image: '/api/placeholder/600/400',
      technologies: ['Power BI', 'DAX', 'SQL Server', 'Excel', 'Power Query'],
      features: [
        'Real-time sales tracking',
        'Geographic sales distribution',
        'Product performance analysis',
        'Trend forecasting',
        'Automated report generation'
      ],
      metrics: {
        dataPoints: '500K+',
        refreshRate: 'Real-time',
        users: '50+',
        efficiency: '40% faster'
      },
      githubUrl: 'https://github.com/kumarnaidu/sales-dashboard',
      liveUrl: 'https://app.powerbi.com/sales-analytics',
      status: 'completed',
      featured: true,
      date: 'Jul 2024'
    },
    {
      id: 3,
      title: 'Social Media Sentiment Analysis',
      category: 'nlp',
      description: 'NLP-powered sentiment analysis tool for social media monitoring and brand perception tracking.',
      longDescription: 'Built a sentiment analysis system using natural language processing to analyze social media posts and comments. Implemented BERT-based models for accurate sentiment classification and real-time monitoring capabilities.',
      image: '/api/placeholder/600/400',
      technologies: ['Python', 'NLTK', 'TensorFlow', 'BERT', 'Flask', 'MongoDB'],
      features: [
        'Real-time sentiment tracking',
        'Multi-platform data collection',
        'Emotion classification',
        'Trend analysis and reporting',
        'API for integration'
      ],
      metrics: {
        accuracy: '92%',
        postsAnalyzed: '1M+',
        languages: '5',
        responseTime: '<2s'
      },
      githubUrl: 'https://github.com/kumarnaidu/sentiment-analysis',
      liveUrl: 'https://sentiment-analyzer-demo.herokuapp.com',
      status: 'completed',
      featured: false,
      date: 'Jun 2024'
    },
    {
      id: 4,
      title: 'E-commerce Recommendation Engine',
      category: 'machine-learning',
      description: 'Collaborative filtering recommendation system for personalized product suggestions and improved user experience.',
      longDescription: 'Developed a sophisticated recommendation engine using collaborative filtering and content-based approaches. Implemented matrix factorization techniques and deep learning models for personalized product recommendations.',
      image: '/api/placeholder/600/400',
      technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Redis', 'FastAPI', 'PostgreSQL'],
      features: [
        'Collaborative filtering algorithm',
        'Content-based recommendations',
        'Real-time personalization',
        'A/B testing framework',
        'Performance optimization'
      ],
      metrics: {
        clickThrough: '+25%',
        conversion: '+18%',
        userEngagement: '+35%',
        recommendations: '10M+ daily'
      },
      githubUrl: 'https://github.com/kumarnaidu/recommendation-engine',
      liveUrl: 'https://ecommerce-recommender.vercel.app',
      status: 'completed',
      featured: true,
      date: 'May 2024'
    },
    {
      id: 5,
      title: 'Financial Market Predictor',
      category: 'data-science',
      description: 'Time series analysis and prediction model for stock market trends using advanced statistical methods.',
      longDescription: 'Created a financial market prediction system using time series analysis, LSTM networks, and technical indicators. Implemented risk assessment models and portfolio optimization strategies.',
      image: '/api/placeholder/600/400',
      technologies: ['Python', 'TensorFlow', 'Pandas', 'NumPy', 'Plotly', 'Alpha Vantage API'],
      features: [
        'LSTM-based price prediction',
        'Technical indicator analysis',
        'Risk assessment models',
        'Portfolio optimization',
        'Real-time data integration'
      ],
      metrics: {
        accuracy: '78%',
        sharpeRatio: '1.45',
        maxDrawdown: '12%',
        backtestPeriod: '5 years'
      },
      githubUrl: 'https://github.com/kumarnaidu/market-predictor',
      liveUrl: 'https://financial-predictor.streamlit.app',
      status: 'in-progress',
      featured: false,
      date: 'Apr 2024'
    },
    {
      id: 6,
      title: 'Healthcare Data Pipeline',
      category: 'data-engineering',
      description: 'Automated ETL pipeline for healthcare data processing, cleaning, and analysis with HIPAA compliance.',
      longDescription: 'Built a robust data pipeline for healthcare analytics with automated data ingestion, cleaning, and transformation. Implemented security measures for HIPAA compliance and real-time monitoring.',
      image: '/api/placeholder/600/400',
      technologies: ['Python', 'Apache Airflow', 'PostgreSQL', 'Docker', 'AWS S3', 'Pandas'],
      features: [
        'Automated data ingestion',
        'Data quality monitoring',
        'HIPAA compliant processing',
        'Real-time alerts',
        'Scalable architecture'
      ],
      metrics: {
        dataVolume: '100GB+ daily',
        processingTime: '85% faster',
        accuracy: '99.5%',
        uptime: '99.9%'
      },
      githubUrl: 'https://github.com/kumarnaidu/healthcare-pipeline',
      liveUrl: '#',
      status: 'completed',
      featured: false,
      date: 'Mar 2024'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects', count: projects.length },
    { id: 'machine-learning', label: 'Machine Learning', count: projects.filter(p => p.category === 'machine-learning').length },
    { id: 'analytics', label: 'Data Analytics', count: projects.filter(p => p.category === 'analytics').length },
    { id: 'nlp', label: 'NLP', count: projects.filter(p => p.category === 'nlp').length },
    { id: 'data-science', label: 'Data Science', count: projects.filter(p => p.category === 'data-science').length },
    { id: 'data-engineering', label: 'Data Engineering', count: projects.filter(p => p.category === 'data-engineering').length }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const featuredProjects = projects.filter(project => project.featured);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'machine-learning': return Brain;
      case 'analytics': return BarChart3;
      case 'nlp': return Globe;
      case 'data-science': return Database;
      case 'data-engineering': return Code;
      default: return Zap;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-emerald-400 bg-emerald-400/20 border-emerald-400/50';
      case 'in-progress': return 'text-blue-400 bg-blue-400/20 border-blue-400/50';
      case 'planned': return 'text-yellow-400 bg-yellow-400/20 border-yellow-400/50';
      default: return 'text-gray-400 bg-gray-400/20 border-gray-400/50';
    }
  };

  return (
    <section id="projects" ref={sectionRef} className="py-20 section-bg particle-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-inter font-bold mb-4 text-white">
              Featured <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-inter">
              Showcasing data science, machine learning, and analytics projects that demonstrate practical problem-solving skills
            </p>
          </div>

          {/* Featured Projects */}
          <div className="mb-16">
            <h3 className="text-2xl font-inter font-semibold text-emerald-400 mb-8 text-center">
              🌟 Highlighted Projects
            </h3>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredProjects.map((project, index) => {
                const IconComponent = getCategoryIcon(project.category);
                return (
                  <div
                    key={project.id}
                    className="glassmorphism p-6 rounded-2xl card-hover hover:scale-105 transition-all duration-500 border border-cyan-500/30 hover:border-cyan-400/60 shadow-lg hover:shadow-cyan-500/20"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    {/* Project Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mr-4">
                          <IconComponent className="text-cyan-400" size={24} />
                        </div>
                        <div>
                          <h4 className="text-xl font-inter font-semibold text-white">{project.title}</h4>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className={`px-2 py-1 text-xs rounded-full border font-inter ${getStatusColor(project.status)}`}>
                              {project.status.replace('-', ' ').toUpperCase()}
                            </span>
                            <Star className="text-yellow-400" size={16} />
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-400 font-inter">{project.date}</div>
                    </div>

                    {/* Project Description */}
                    <p className="text-gray-300 mb-4 font-inter">{project.description}</p>

                    {/* Technologies */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 4).map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 text-xs rounded-full glassmorphism border border-blue-400/50 text-blue-400 font-inter"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-3 py-1 text-xs rounded-full bg-gray-700/50 text-gray-400 font-inter">
                            +{project.technologies.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Key Metrics */}
                    <div className="mb-4 p-3 glassmorphism rounded-lg">
                      <h5 className="text-sm font-inter font-semibold text-emerald-400 mb-2">Key Metrics</h5>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {Object.entries(project.metrics).slice(0, 4).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="text-gray-400 font-inter capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                            <span className="text-cyan-400 font-inter font-medium">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                      <button
                        onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                        className="flex items-center px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:scale-105 transition-all duration-300 font-inter text-sm"
                      >
                        <Eye size={16} className="mr-2" />
                        View Details
                      </button>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center px-4 py-2 border border-emerald-400 text-emerald-400 rounded-lg hover:bg-emerald-400/10 transition-all duration-300 font-inter text-sm"
                      >
                        <Github size={16} className="mr-2" />
                        Code
                      </a>
                      {project.liveUrl !== '#' && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center px-4 py-2 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-400/10 transition-all duration-300 font-inter text-sm"
                        >
                          <ExternalLink size={16} className="mr-2" />
                          Live Demo
                        </a>
                      )}
                    </div>

                    {/* Expanded Details */}
                    {selectedProject === project.id && (
                      <div className="mt-6 p-4 glassmorphism rounded-lg border border-cyan-400/30 animate-in slide-in-from-top duration-300">
                        <h5 className="text-lg font-inter font-semibold text-white mb-3">Project Details</h5>
                        <p className="text-gray-300 mb-4 font-inter">{project.longDescription}</p>
                        
                        <div className="mb-4">
                          <h6 className="text-sm font-inter font-semibold text-emerald-400 mb-2">Key Features</h6>
                          <ul className="space-y-1">
                            {project.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start space-x-2">
                                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-gray-300 font-inter text-sm">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h6 className="text-sm font-inter font-semibold text-blue-400 mb-2">All Technologies</h6>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 text-xs rounded-full glassmorphism border border-blue-400/30 text-blue-400 font-inter"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-8">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-3 rounded-xl font-inter font-medium transition-all duration-300 hover:scale-105 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-400/50 shadow-lg shadow-cyan-400/20'
                      : 'text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 border border-gray-600'
                  }`}
                >
                  {category.label} ({category.count})
                </button>
              ))}
            </div>
          </div>

          {/* All Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => {
              const IconComponent = getCategoryIcon(project.category);
              return (
                <div
                  key={project.id}
                  className="glassmorphism p-6 rounded-2xl card-hover hover:scale-105 transition-all duration-500 border border-gray-600 hover:border-cyan-400/40 shadow-lg hover:shadow-cyan-500/10"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-emerald-500/20 flex items-center justify-center mr-3">
                        <IconComponent className="text-blue-400" size={20} />
                      </div>
                      <div>
                        <h4 className="text-lg font-inter font-semibold text-white">{project.title}</h4>
                        <span className={`px-2 py-1 text-xs rounded-full border font-inter ${getStatusColor(project.status)}`}>
                          {project.status.replace('-', ' ').toUpperCase()}
                        </span>
                      </div>
                    </div>
                    {project.featured && <Star className="text-yellow-400" size={16} />}
                  </div>
                  
                  <p className="text-gray-300 mb-4 font-inter text-sm">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 text-xs rounded-full bg-gray-700/50 text-gray-300 font-inter"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 text-xs rounded-full bg-gray-700/50 text-gray-400 font-inter">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                    <div className="flex items-center">
                      <Calendar size={14} className="mr-1" />
                      {project.date}
                    </div>
                    <div className="flex items-center space-x-2">
                      <GitBranch size={14} />
                      <span>{project.category.replace('-', ' ')}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center px-3 py-2 bg-gradient-to-r from-cyan-500/80 to-blue-600/80 text-white rounded-lg hover:scale-105 transition-all duration-300 font-inter text-xs"
                    >
                      <Github size={14} className="mr-1" />
                      Code
                    </a>
                    {project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center px-3 py-2 border border-emerald-400/60 text-emerald-400 rounded-lg hover:bg-emerald-400/10 transition-all duration-300 font-inter text-xs"
                      >
                        <ExternalLink size={14} className="mr-1" />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Project Stats */}
          <div className="mt-16 text-center glassmorphism p-8 rounded-2xl border border-emerald-500/30 hover:border-emerald-400/60 shadow-lg hover:shadow-emerald-500/20">
            <h3 className="text-2xl font-inter font-semibold text-emerald-400 mb-4">
              Project Portfolio Summary
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl font-inter font-bold text-cyan-400">{projects.length}</div>
                <div className="text-sm text-gray-400 font-inter">Total Projects</div>
              </div>
              <div>
                <div className="text-3xl font-inter font-bold text-blue-400">{featuredProjects.length}</div>
                <div className="text-sm text-gray-400 font-inter">Featured</div>
              </div>
              <div>
                <div className="text-3xl font-inter font-bold text-emerald-400">{categories.length - 1}</div>
                <div className="text-sm text-gray-400 font-inter">Categories</div>
              </div>
              <div>
                <div className="text-3xl font-inter font-bold text-yellow-400">{projects.filter(p => p.status === 'completed').length}</div>
                <div className="text-sm text-gray-400 font-inter">Completed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
