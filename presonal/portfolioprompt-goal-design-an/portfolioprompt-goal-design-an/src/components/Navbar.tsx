import React, { useState } from 'react'
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react'
import { clsx } from 'clsx'
import { Button } from './ui/Button'

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" }
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className={clsx(
        // translucent warm-cream background inspired by Nano Banana + subtle blur
        "sticky top-0 z-40 w-full bg-[rgba(255,250,240,0.95)] backdrop-blur-sm border-b border-[rgba(31,41,55,0.06)]",
        "transition-all"
      )}
      aria-label="Main"
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-8 flex items-center justify-between h-16">
        <a href="#home" className="flex items-center gap-2">
          <span className="font-grotesk text-2xl text-[#FFD400] font-bold tracking-wide">
            Kumar Naidu
          </span>
        </a>
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={clsx(
                // body link color: charcoal/neutral; hover to banana yellow
                "font-medium text-[#374151] hover:text-[#FFD400] transition-colors px-2 py-1 rounded-xl",
                // accessible focus ring using pale yellow
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(253,230,138,0.9)]"
              )}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/KumarNaiduChukka"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[#374151] hover:text-[#FFD400] transition-colors"
          >
            <Github size={22} />
          </a>
          <a
            href="https://linkedin.com/in/kumarnaiduchukka"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[#374151] hover:text-[#FFB84D] transition-colors"
          >
            <Linkedin size={22} />
          </a>
          <a
            href="mailto:chukkakumar222@gmail.com"
            aria-label="Email"
            className="text-[#374151] hover:text-[rgba(253,230,138,1)] transition-colors"
          >
            <Mail size={22} />
          </a>
          <Button
            className="ml-4 hidden md:inline-flex"
            asChild
            size="sm"
            variant="primary"
          >
            <a
              href="#contact"
              // Button anchor override: use solid banana background with dark text
              className="inline-block bg-[#FFD400] text-[#0f1724] px-4 py-2 rounded-lg font-medium"
            >
              Get in Touch
            </a>
          </Button>
          <button
            className="md:hidden ml-2 text-[#FFD400] hover:text-[rgba(253,230,138,1)]"
            onClick={() => setOpen((s) => !s)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>
      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[rgba(255,250,240,0.98)] backdrop-blur-sm border-b border-[rgba(31,41,55,0.06)] px-6 py-4">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-medium text-[#374151] hover:text-[#FFD400] transition-colors px-2 py-1 rounded-xl"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
