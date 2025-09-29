
'use client';

import { useState, useEffect, useRef } from 'react';

export default function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const socialLinks = [
    { icon: 'ri-linkedin-fill', url: '#', name: 'LinkedIn', accent: '#0077B5' },
    { icon: 'ri-github-fill', url: '#', name: 'GitHub', accent: '#333' },
    { icon: 'ri-twitter-fill', url: '#', name: 'Twitter', accent: '#1DA1F2' },
    { icon: 'ri-mail-fill', url: 'mailto:chukka@example.com', name: 'Email', accent: '#EA4335' },
    { icon: 'ri-phone-fill', url: 'tel:+1234567890', name: 'Phone', accent: '#34C759' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const formObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFormVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    if (formRef.current) {
      formObserver.observe(formRef.current);
    }

    return () => {
      observer.disconnect();
      formObserver.disconnect();
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission with enhanced feedback
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Create success notification
      const notification = document.createElement('div');
      notification.className = 'fixed top-8 right-8 bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-3 rounded-xl shadow-lg z-50 animate-fade-in-right';
      notification.innerHTML = `
        <div class="flex items-center space-x-2">
          <i class="ri-check-line"></i>
          <span>Message sent successfully!</span>
        </div>
      `;
      document.body.appendChild(notification);
      
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 3000);
    }, 2000);
  };

  return (
    <section id="contact" className="py-20 px-6 relative overflow-hidden perspective-container" ref={sectionRef}>
      <div className="container mx-auto max-w-6xl">
        <div className={`text-center mb-20 ${isVisible ? 'fade-in-up-morph' : 'opacity-0'}`}>
          <h2 className="text-5xl font-bold text-white mb-6">
            Get In <span className="text-[#D8ECF8] animate-gradient-wave bg-gradient-to-r from-[#D8ECF8] via-blue-400 to-[#D8ECF8] bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D8ECF8] to-transparent mx-auto mb-4 animate-gradient-wave"></div>
          <p className="text-xl text-white/60">Let's discuss your next project</p>
        </div>

        <div className="grid md:grid-cols-2 gap-20 items-start">
          {/* Enhanced Left side - Social Links */}
          <div className={`space-y-10 ${isVisible ? 'parallax-slide-left' : 'opacity-0'}`}>
            <div className={`${isVisible ? 'fade-in-up-morph stagger-1' : 'opacity-0'}`}>
              <h3 className="text-3xl font-semibold text-white mb-6 relative">
                Connect With Me
                <div className="absolute -bottom-2 left-0 w-16 h-1 bg-gradient-to-r from-[#D8ECF8] to-blue-400 rounded-full animate-gradient-wave"></div>
              </h3>
              <p className="text-lg text-white/80 leading-relaxed mb-8">
                Ready to bring your ideas to life? I'd love to hear about your project and discuss how we can work together to create something amazing.
              </p>
            </div>

            <div className="space-y-4">
              {socialLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.url}
                  className={`group flex items-center space-x-5 p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-[#D8ECF8]/5 hover:border-[#D8ECF8]/30 transition-all duration-700 transform cursor-pointer hover-lift-advanced ${
                    isVisible ? `morph-card stagger-${index + 2}` : 'opacity-0 scale-90'
                  }`}
                  style={{
                    boxShadow: `0 8px 32px rgba(0,0,0,0.1)`,
                    background: `linear-gradient(135deg, ${link.accent}08, rgba(255,255,255,0.03))`
                  }}
                >
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-500 animate-float-rotate"
                    style={{ 
                      background: `linear-gradient(135deg, ${link.accent}20, ${link.accent}10)`,
                      border: `1px solid ${link.accent}30`,
                      animationDelay: `${index * 0.3}s`
                    }}
                  >
                    <i 
                      className={`${link.icon} text-2xl w-6 h-6 flex items-center justify-center group-hover:animate-advanced-pulse-glow`}
                      style={{ color: link.accent }}
                    ></i>
                  </div>
                  <div className="flex-1">
                    <span className="text-white font-semibold text-xl group-hover:text-[#D8ECF8] transition-colors duration-500 block">
                      {link.name}
                    </span>
                    <span className="text-white/50 text-sm">Click to connect</span>
                  </div>
                  <i className="ri-arrow-right-line text-white/30 group-hover:text-[#D8ECF8] group-hover:translate-x-2 transition-all duration-300"></i>
                </a>
              ))}
            </div>

            {/* Enhanced availability status */}
            <div className={`mt-10 ${isVisible ? 'fade-in-up-morph stagger-8' : 'opacity-0'}`}>
              <div className="p-6 bg-gradient-to-r from-green-400/10 to-emerald-400/10 border border-green-400/20 rounded-2xl hover-lift-advanced">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-4 h-4 bg-green-400 rounded-full animate-advanced-pulse-glow"></div>
                    <div className="absolute inset-0 w-4 h-4 bg-green-400 rounded-full animate-ping opacity-75"></div>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">Available for Projects</h4>
                    <p className="text-green-300 text-sm">Open to new opportunities</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Right side - Contact Form */}
          <div ref={formRef} className={`${formVisible ? 'parallax-slide-right' : 'opacity-0'}`}>
            <form onSubmit={handleSubmit} className="space-y-8 bg-white/3 backdrop-blur-md border border-white/10 rounded-3xl p-10 hover:bg-white/5 transition-all duration-700 hover-lift-advanced">
              <div className="space-y-6">
                <div className={`relative ${formVisible ? 'fade-in-up-morph stagger-1' : 'opacity-0'}`}>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Your Name"
                    required
                    className="w-full px-6 py-4 bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/50 focus:border-[#D8ECF8]/50 focus:outline-none focus:ring-2 focus:ring-[#D8ECF8]/20 transition-all duration-500 text-lg hover:bg-white/8"
                  />
                  {focusedField === 'name' && (
                    <div className="absolute -bottom-1 left-6 right-6 h-0.5 bg-gradient-to-r from-[#D8ECF8] to-blue-400 animate-gradient-wave"></div>
                  )}
                </div>

                <div className={`relative ${formVisible ? 'fade-in-up-morph stagger-2' : 'opacity-0'}`}>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Your Email"
                    required
                    className="w-full px-6 py-4 bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/50 focus:border-[#D8ECF8]/50 focus:outline-none focus:ring-2 focus:ring-[#D8ECF8]/20 transition-all duration-500 text-lg hover:bg-white/8"
                  />
                  {focusedField === 'email' && (
                    <div className="absolute -bottom-1 left-6 right-6 h-0.5 bg-gradient-to-r from-[#D8ECF8] to-blue-400 animate-gradient-wave"></div>
                  )}
                </div>

                <div className={`relative ${formVisible ? 'fade-in-up-morph stagger-3' : 'opacity-0'}`}>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('subject')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Subject"
                    required
                    className="w-full px-6 py-4 bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/50 focus:border-[#D8ECF8]/50 focus:outline-none focus:ring-2 focus:ring-[#D8ECF8]/20 transition-all duration-500 text-lg hover:bg-white/8"
                  />
                  {focusedField === 'subject' && (
                    <div className="absolute -bottom-1 left-6 right-6 h-0.5 bg-gradient-to-r from-[#D8ECF8] to-blue-400 animate-gradient-wave"></div>
                  )}
                </div>

                <div className={`relative ${formVisible ? 'fade-in-up-morph stagger-4' : 'opacity-0'}`}>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Your Message"
                    rows={6}
                    maxLength={500}
                    required
                    className="w-full px-6 py-4 bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/50 focus:border-[#D8ECF8]/50 focus:outline-none focus:ring-2 focus:ring-[#D8ECF8]/20 transition-all duration-500 resize-none text-lg hover:bg-white/8"
                  ></textarea>
                  <div className="absolute bottom-3 right-3 text-white/40 text-sm">
                    {formData.message.length}/500
                  </div>
                  {focusedField === 'message' && (
                    <div className="absolute -bottom-1 left-6 right-6 h-0.5 bg-gradient-to-r from-[#D8ECF8] to-blue-400 animate-gradient-wave"></div>
                  )}
                </div>
              </div>

              <div className={`${formVisible ? 'fade-in-up-morph stagger-5' : 'opacity-0'}`}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-5 bg-gradient-to-r from-[#D8ECF8] to-blue-400 text-black font-bold text-lg rounded-2xl hover:shadow-2xl hover:shadow-[#D8ECF8]/30 transform transition-all duration-500 cursor-pointer whitespace-nowrap btn-glow-effect hover-lift-advanced ${
                    isSubmitting 
                      ? 'opacity-70 cursor-not-allowed scale-95' 
                      : 'hover:scale-105 active:scale-95'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-3">
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <i className="ri-send-plane-2-line w-5 h-5 flex items-center justify-center"></i>
                      </>
                    )}
                  </div>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Enhanced floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-advanced-twinkle"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              background: `linear-gradient(45deg, #D8ECF8${Math.floor(Math.random() * 90 + 10).toString(16)}, transparent)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${Math.random() * 4 + 4}s`
            }}
          />
        ))}
      </div>
    </section>
  );
}
