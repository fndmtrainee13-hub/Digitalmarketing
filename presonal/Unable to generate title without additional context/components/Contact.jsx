import { useState, useEffect, useRef } from 'react';
import { Mail, MapPin, Github, Linkedin, Download, Copy, Check, Send, User, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');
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

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('chukkakumar222@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    
    // Simulate form submission (replace with actual backend integration)
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormStatus(''), 3000);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'chukkakumar222@gmail.com',
      action: () => window.open('mailto:chukkakumar222@gmail.com'),
      copyable: true
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Vizianagaram, Andhra Pradesh, India (IST)',
      action: null,
      copyable: false
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/KumarNaiduChukka',
      action: () => window.open('https://github.com/KumarNaiduChukka', '_blank'),
      copyable: false
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/kumarnaiduchukka',
      action: () => window.open('https://linkedin.com/in/kumarnaiduchukka', '_blank'),
      copyable: false
    }
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-20 section-bg particle-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-inter font-bold mb-4 text-white">
              Get In <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 bg-clip-text text-transparent">Touch</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-inter">
              Ready to collaborate? Let's discuss how we can work together to unlock insights from your data.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="glassmorphism p-6 rounded-2xl card-hover hover:scale-105 transition-all duration-500 border border-cyan-500/30 hover:border-cyan-400/60 shadow-lg hover:shadow-cyan-500/20">
                <h3 className="text-2xl font-inter font-semibold text-text-primary mb-6">
                  Contact Information
                </h3>
                
                <div className="space-y-6">
                  {contactInfo.map((info, index) => {
                    const IconComponent = info.icon;
                    return (
                      <div
                        key={info.label}
                        className="flex items-center justify-between p-4 glassmorphism rounded-xl hover:scale-105 transition-all duration-300 border border-border hover:border-info/40"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                            <IconComponent className="text-primary" size={20} />
                          </div>
                          <div>
                            <p className="text-sm text-text-muted font-inter">{info.label}</p>
                            <p className="text-text-body font-medium font-inter">{info.value}</p>
                          </div>
                        </div>
                        
                        <div className="flex space-x-2">
                          {info.copyable && (
                            <button
                              onClick={copyEmail}
                              className="text-cyan-400 hover:text-emerald-400 transition-all duration-300 hover:scale-110 font-inter font-medium"
                              title="Copy email"
                            >
                              {copied ? <Check size={16} /> : <Copy size={16} />}
                            </button>
                          )}
                          {info.action && (
                            <button
                              onClick={info.action}
                              className="p-2 rounded-lg bg-primary/20 text-primary hover:scale-110 transition-all duration-300"
                              title={`Open ${info.label}`}
                            >
                              <Send size={16} />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Download CV */}
                <div className="mt-8 pt-6 border-t border-border">
                  <Button
                    variant="outline"
                    className="w-full border-2 border-accent text-accent hover:bg-gradient-to-r hover:from-accent hover:to-primary hover:text-background px-6 py-3 rounded-xl hover:scale-110 hover:rotate-1 transition-all duration-300 shadow-lg hover:shadow-accent/50 font-inter"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download CV
                  </Button>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="glassmorphism p-6 rounded-2xl card-hover hover:scale-105 transition-all duration-300 border border-border hover:border-info/40">
                <h4 className="text-lg font-inter font-semibold text-white mb-2">
                  Let's Connect
                </h4>
                <p className="text-gray-300 mb-4 font-inter">Get in touch with me to discuss your project and explore how we can work together.</p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-inter font-bold text-primary">24h</div>
                    <div className="text-sm text-text-muted font-inter">Response Time</div>
                  </div>
                  <div>
                    <div className="text-2xl font-inter font-bold text-info">IST</div>
                    <div className="text-sm text-text-muted font-inter">Timezone</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glassmorphism p-8 rounded-2xl card-hover hover:scale-105 transition-all duration-500 border border-blue-500/30 hover:border-blue-400/60 shadow-lg hover:shadow-blue-500/20">
              <h3 className="text-2xl font-inter font-semibold text-blue-400 mb-6 text-center">
                Send a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2 font-inter">
                    Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted" size={18} />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder-muted-foreground neon-focus transition-all duration-300"
                      placeholder="Your full name"
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2 font-inter">
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted" size={18} />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder-muted-foreground neon-focus transition-all duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2 font-inter">
                    Message *
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-4 text-text-muted" size={18} />
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl glassmorphism border border-gray-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 text-white placeholder-gray-400 font-inter"
                      placeholder="Tell me about your project, goals, and how I can help..."
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-500 text-white font-inter font-semibold py-3 px-8 rounded-xl hover:scale-105 hover:rotate-1 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 animate-gradient-x disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {formStatus === 'sending' ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-background mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>

                {/* Form Status */}
                {formStatus === 'success' && (
                  <div className="mt-4 p-4 bg-emerald-500/20 border border-emerald-400/50 rounded-xl text-emerald-400 text-center font-inter">
                    Message sent successfully! I'll get back to you within 24 hours.
                  </div>
                )}
              </form>

              {/* Form Note */}
              <div className="mt-6 p-4 glassmorphism rounded-xl">
                <p className="text-sm text-text-muted text-center font-inter">
                  All fields are required. Your information will be kept confidential and used only to respond to your inquiry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

