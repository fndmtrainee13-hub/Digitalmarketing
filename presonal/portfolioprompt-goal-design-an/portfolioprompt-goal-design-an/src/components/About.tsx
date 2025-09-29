import React from 'react'
import { Badge } from './ui/Badge'
import { CredibilityStrip } from './CredibilityStrip'

export const About: React.FC = () => (
  <section
    className="max-w-3xl mx-auto py-16 px-6 text-center rounded-3xl shadow-lg overflow-hidden"
    style={{
      // warm-cream vertical gradient (matches other components)
      background:
        'linear-gradient(180deg, rgba(255,250,240,0.98) 0%, rgba(255,247,234,0.98) 55%, rgba(255,244,217,0.98) 100%)',
      border: '1px solid rgba(15,23,36,0.04)',
    }}
  >
    <div className="relative mb-8">
      {/* soft colorful halo to hint brand colors (banana -> teal) */}
      <div
        className="absolute inset-0 rounded-full blur-xl opacity-20"
        style={{
          background: 'linear-gradient(90deg, rgba(255,212,0,0.35) 0%, rgba(0,255,216,0.25) 60%)',
          transform: 'scale(1.08)',
        }}
        aria-hidden
      />
      <img
        src="/profile.jpg"
        alt="Profile"
        className="relative mx-auto rounded-full w-32 h-32 object-cover shadow-lg border-4"
        style={{ borderColor: '#FFD400' }}
      />
    </div>

    <h2
      className="text-4xl md:text-5xl font-extrabold font-[Montserrat,Inter,sans-serif] mb-2 tracking-tight"
      // banana -> soft orange -> teal headline gradient for brand continuity
      style={{
        backgroundImage: 'linear-gradient(90deg,#FFD400 0%, #FFB84D 45%, #00FFD8 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
      }}
    >
      Kumar Naidu Chukka
    </h2>

    <p className="text-lg text-[#0f1724] mb-4 font-medium font-[Inter,sans-serif]">
      Data Analytics, ML & GenAI Specialist
    </p>

    <p className="mb-6 text-[#374151] text-base max-w-2xl mx-auto font-[Inter,sans-serif] leading-relaxed">
      I build explainable AI, dashboards, and agentic workflows that drive measurable business impact.
      <br />
      <span className="italic font-medium" style={{ color: '#2563EB' }}>
        Creativity, trust, and clarity in every project.
      </span>
    </p>

    <CredibilityStrip />

    <div className="flex flex-wrap justify-center gap-2 mt-6">
      {/* Keep Badge API the same; color tokens should map to your design system */}
      <Badge color="accent">Python</Badge>
      <Badge color="highlight">SQL</Badge>
      <Badge color="accent">Power BI</Badge>
      <Badge color="highlight">GenAI</Badge>
      <Badge color="accent">ML</Badge>
    </div>
  </section>
)
