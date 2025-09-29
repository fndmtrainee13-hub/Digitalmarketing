import React from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'
import { clsx } from 'clsx'

export const Footer: React.FC = () => (
  <footer className="mt-16 border-t border-surface2 bg-bg/80 py-8 text-secondary text-sm">
    <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
      <div>
        <span className="font-grotesk font-bold text-accent">Kumar Naidu Chukka</span>
        <span className="ml-2">— Data Analytics & AI Portfolio</span>
      </div>
      <div className="flex items-center gap-3">
        <a
          href="mailto:chukkakumar222@gmail.com"
          className="hover:text-highlight"
          aria-label="Email"
        >
          <Mail size={20} />
        </a>
        <a
          href="https://linkedin.com/in/kumarnaiduchukka"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent2"
          aria-label="LinkedIn"
        >
          <Linkedin size={20} />
        </a>
        <a
          href="https://github.com/KumarNaiduChukka"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent"
          aria-label="GitHub"
        >
          <Github size={20} />
        </a>
      </div>
      <div>
        <span>&copy; {new Date().getFullYear()} Kumar Naidu Chukka. All rights reserved.</span>
      </div>
    </div>
  </footer>
);