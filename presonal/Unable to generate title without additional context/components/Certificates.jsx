import { useState, useEffect, useRef } from 'react';
import { Award, Calendar, ExternalLink, Download, CheckCircle, Star } from 'lucide-react';

const Certificates = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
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

  const certificates = [
    {
      id: 1,
      title: 'IBM Data Science Professional Certificate',
      issuer: 'IBM via Coursera',
      date: 'August 2024',
      category: 'data-science',
      description: 'Comprehensive program covering data science methodology, Python, SQL, machine learning, and data visualization.',
      skills: ['Python', 'SQL', 'Machine Learning', 'Data Visualization', 'Jupyter Notebooks'],
      credentialId: 'IBM-DS-2024-001',
      verificationUrl: '#',
      downloadUrl: '#',
      featured: true
    },
    {
      id: 2,
      title: 'Google Analytics Individual Qualification',
      issuer: 'Google',
      date: 'July 2024',
      category: 'marketing',
      description: 'Demonstrates proficiency in Google Analytics including advanced analysis and reporting.',
      skills: ['Google Analytics', 'Web Analytics', 'Conversion Tracking', 'Reporting'],
      credentialId: 'GA-IQ-2024-002',
      verificationUrl: '#',
      downloadUrl: '#',
      featured: false
    },
    {
      id: 3,
      title: 'AWS Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: 'June 2024',
      category: 'cloud',
      description: 'Foundational understanding of AWS Cloud services and basic architectural principles.',
      skills: ['AWS Services', 'Cloud Computing', 'Security', 'Pricing Models'],
      credentialId: 'AWS-CP-2024-003',
      verificationUrl: '#',
      downloadUrl: '#',
      featured: true
    },
    {
      id: 4,
      title: 'Microsoft Power BI Data Analyst',
      issuer: 'Microsoft',
      date: 'May 2024',
      category: 'analytics',
      description: 'Expertise in designing and building scalable data models and creating compelling reports.',
      skills: ['Power BI', 'DAX', 'Power Query', 'Data Modeling', 'Report Design'],
      credentialId: 'MS-PBI-2024-004',
      verificationUrl: '#',
      downloadUrl: '#',
      featured: false
    },
    {
      id: 5,
      title: 'Python for Data Science and AI',
      issuer: 'IBM via edX',
      date: 'April 2024',
      category: 'programming',
      description: 'Advanced Python programming for data science, machine learning, and artificial intelligence.',
      skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'],
      credentialId: 'IBM-PY-2024-005',
      verificationUrl: '#',
      downloadUrl: '#',
      featured: false
    },
    {
      id: 6,
      title: 'Digital Marketing Fundamentals',
      issuer: 'Google Digital Garage',
      date: 'March 2024',
      category: 'marketing',
      description: 'Comprehensive understanding of digital marketing strategies and tools.',
      skills: ['SEO', 'SEM', 'Social Media Marketing', 'Content Marketing', 'Analytics'],
      credentialId: 'GDG-DM-2024-006',
      verificationUrl: '#',
      downloadUrl: '#',
      featured: false
    }
  ];

  const categories = [
    { id: 'all', label: 'All Certificates', count: certificates.length },
    { id: 'data-science', label: 'Data Science', count: certificates.filter(cert => cert.category === 'data-science').length },
    { id: 'analytics', label: 'Analytics', count: certificates.filter(cert => cert.category === 'analytics').length },
    { id: 'cloud', label: 'Cloud Computing', count: certificates.filter(cert => cert.category === 'cloud').length },
    { id: 'marketing', label: 'Digital Marketing', count: certificates.filter(cert => cert.category === 'marketing').length },
    { id: 'programming', label: 'Programming', count: certificates.filter(cert => cert.category === 'programming').length }
  ];

  const filteredCertificates = selectedCategory === 'all' 
    ? certificates 
    : certificates.filter(cert => cert.category === selectedCategory);

  const featuredCertificates = certificates.filter(cert => cert.featured);

  return (
    <section id="certificates" ref={sectionRef} className="py-20 section-bg-alt particle-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-inter font-bold mb-4 text-white">
              Certificates & <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 bg-clip-text text-transparent">Credentials</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-inter">
              Professional certifications and credentials that validate my expertise in data science, analytics, and technology
            </p>
          </div>

          {/* Featured Certificates */}
          <div className="mb-12">
            <h3 className="text-2xl font-inter font-semibold text-emerald-400 mb-8 text-center">
              Featured Certifications
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredCertificates.map((cert, index) => (
                <div
                  key={cert.id}
                  className="glassmorphism p-6 rounded-2xl card-hover hover:scale-105 transition-all duration-500 border border-cyan-500/30 hover:border-cyan-400/60 shadow-lg hover:shadow-cyan-500/20"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mr-4">
                        <Award className="text-cyan-400" size={24} />
                      </div>
                      <div>
                        <h4 className="text-lg font-inter font-semibold text-white">{cert.title}</h4>
                        <p className="text-cyan-400 font-inter">{cert.issuer}</p>
                      </div>
                    </div>
                    <Star className="text-yellow-400" size={20} />
                  </div>
                  
                  <p className="text-gray-300 mb-4 font-inter">{cert.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-2" />
                      {cert.date}
                    </div>
                    <div className="flex items-center">
                      <CheckCircle size={16} className="mr-2 text-emerald-400" />
                      Verified
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {cert.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs rounded-full glassmorphism border border-blue-400/50 text-blue-400 font-inter"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-3">
                    <button className="flex items-center px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:scale-105 transition-all duration-300 font-inter text-sm">
                      <ExternalLink size={16} className="mr-2" />
                      Verify
                    </button>
                    <button className="flex items-center px-4 py-2 border border-emerald-400 text-emerald-400 rounded-lg hover:bg-emerald-400/10 transition-all duration-300 font-inter text-sm">
                      <Download size={16} className="mr-2" />
                      Download
                    </button>
                  </div>
                </div>
              ))}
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

          {/* All Certificates Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {filteredCertificates.map((cert, index) => (
              <div
                key={cert.id}
                className="glassmorphism p-6 rounded-2xl card-hover hover:scale-105 transition-all duration-500 border border-gray-600 hover:border-cyan-400/40 shadow-lg hover:shadow-cyan-500/10"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-emerald-500/20 flex items-center justify-center mr-3">
                      <Award className="text-blue-400" size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-inter font-semibold text-white">{cert.title}</h4>
                      <p className="text-blue-400 font-inter text-sm">{cert.issuer}</p>
                    </div>
                  </div>
                  {cert.featured && <Star className="text-yellow-400" size={16} />}
                </div>
                
                <p className="text-gray-300 mb-3 font-inter text-sm">{cert.description}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
                  <div className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    {cert.date}
                  </div>
                  <span className="text-emerald-400">ID: {cert.credentialId}</span>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {cert.skills.slice(0, 3).map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs rounded-full bg-gray-700/50 text-gray-300 font-inter"
                    >
                      {skill}
                    </span>
                  ))}
                  {cert.skills.length > 3 && (
                    <span className="px-2 py-1 text-xs rounded-full bg-gray-700/50 text-gray-400 font-inter">
                      +{cert.skills.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex space-x-2">
                  <button className="flex items-center px-3 py-2 bg-gradient-to-r from-cyan-500/80 to-blue-600/80 text-white rounded-lg hover:scale-105 transition-all duration-300 font-inter text-xs">
                    <ExternalLink size={14} className="mr-1" />
                    Verify
                  </button>
                  <button className="flex items-center px-3 py-2 border border-emerald-400/60 text-emerald-400 rounded-lg hover:bg-emerald-400/10 transition-all duration-300 font-inter text-xs">
                    <Download size={14} className="mr-1" />
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Section */}
          <div className="mt-16 text-center glassmorphism p-8 rounded-2xl border border-emerald-500/30 hover:border-emerald-400/60 shadow-lg hover:shadow-emerald-500/20">
            <h3 className="text-2xl font-inter font-semibold text-emerald-400 mb-4">
              Certification Summary
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl font-inter font-bold text-cyan-400">{certificates.length}</div>
                <div className="text-sm text-gray-400 font-inter">Total Certificates</div>
              </div>
              <div>
                <div className="text-3xl font-inter font-bold text-blue-400">{featuredCertificates.length}</div>
                <div className="text-sm text-gray-400 font-inter">Featured</div>
              </div>
              <div>
                <div className="text-3xl font-inter font-bold text-emerald-400">{categories.length - 1}</div>
                <div className="text-sm text-gray-400 font-inter">Categories</div>
              </div>
              <div>
                <div className="text-3xl font-inter font-bold text-yellow-400">100%</div>
                <div className="text-sm text-gray-400 font-inter">Verified</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
