'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="py-16 px-6 bg-gradient-to-t from-black to-[#05060f] border-t border-white/10">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white">
              Chukka <span className="text-[#D8ECF8]">Kumar Naidu</span>
            </h3>
            <p className="text-white/70 leading-relaxed">
              Full-stack developer passionate about creating immersive digital experiences through modern web technologies and 3D interactive design.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 hover:bg-[#D8ECF8]/20 border border-white/20 hover:border-[#D8ECF8]/40 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer group hover:scale-110"
              >
                <i className="ri-linkedin-fill text-white group-hover:text-[#D8ECF8] transition-colors duration-300 w-5 h-5 flex items-center justify-center"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 hover:bg-[#D8ECF8]/20 border border-white/20 hover:border-[#D8ECF8]/40 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer group hover:scale-110"
              >
                <i className="ri-github-fill text-white group-hover:text-[#D8ECF8] transition-colors duration-300 w-5 h-5 flex items-center justify-center"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 hover:bg-[#D8ECF8]/20 border border-white/20 hover:border-[#D8ECF8]/40 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer group hover:scale-110"
              >
                <i className="ri-twitter-fill text-white group-hover:text-[#D8ECF8] transition-colors duration-300 w-5 h-5 flex items-center justify-center"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xl font-semibold text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-white/70 hover:text-[#D8ECF8] transition-colors duration-300 cursor-pointer"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-xl font-semibold text-white">Get in Touch</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <i className="ri-mail-line text-[#D8ECF8] w-5 h-5 flex items-center justify-center"></i>
                <span className="text-white/70">chukka@example.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="ri-phone-line text-[#D8ECF8] w-5 h-5 flex items-center justify-center"></i>
                <span className="text-white/70">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start space-x-3">
                <i className="ri-map-pin-line text-[#D8ECF8] mt-1 w-5 h-5 flex items-center justify-center"></i>
                <span className="text-white/70">San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-white/50" suppressHydrationWarning={true}>
            © {currentYear} Chukka Kumar Naidu. All rights reserved. Built with passion and precision.
          </p>
        </div>
      </div>
    </footer>
  );
}