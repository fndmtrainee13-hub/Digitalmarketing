import React from 'react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Hero3D } from './components/Hero3D'
import { CredibilityStrip } from './components/CredibilityStrip'
import { ValueProps } from './components/ValueProps'
import { SkillsGrid } from './components/SkillsGrid'
import { ServicesGrid } from './components/ServicesGrid'
import { ProjectsGrid } from './components/ProjectsGrid'
import { Timeline } from './components/Timeline'
import { Education } from './components/Education'
import { CertificationsGrid } from './components/CertificationsGrid'
import { ContactForm } from './components/ContactForm'
import { BackToTopButton } from './components/BackToTopButton'
import { Badge } from './components/ui/Badge'
import { Button } from './components/ui/Button'
import { motion } from 'framer-motion'
import { Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'

const HEADSHOT =
  "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=320&h=320&fit=facearea&facepad=3";

const TAGLINES = [
  "Turning data into decisions: analytics, ML prototypes, and GenAI with marketing context.",
  "Data analytics + AI, powered by business storytelling and cloud-first ML.",
  "From dashboards to deployable ML: measurable impact with explainable, reliable solutions."
];

const BIO = [
  "Kumar is an emerging data analytics professional blending marketing context with cloud-first machine learning. He has interned at ForestNation (digital marketing analytics) and IBM Cloud via Edunet Foundation (end-to-end ML lifecycle: EDA, feature engineering, model evaluation, and lightweight deployment).",
  "His toolkit spans Python, SQL, Power BI, and foundational NLP/ML, with a growing focus on GenAI and agentic workflows. He specializes in translating data into clear business narratives, building decision-ready dashboards, and prototyping reliable, explainable ML solutions."
];

const HOW_I_WORK = [
  "Discover → Analyze → Build → Validate → Explain → Iterate"
];

export default function App() {
  // Tagline A/B test (rotate every reload)
  const tagline = TAGLINES[Math.floor(Math.random() * TAGLINES.length)];
  return (
    <div className="bg-bg min-h-screen flex flex-col font-inter">
      <Navbar />
      <main className="flex-1">
        {/* Home/Hero */}
        <section id="home" className="relative py-8 md:py-16">
          <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-8">
            <div className="flex flex-col md:flex-row items-center gap-8 w-full">
              <div className="flex-shrink-0 flex flex-col items-center">
                <div className="relative mb-3">
                  <img
                    src={HEADSHOT}
                    alt="Kumar Naidu Chukka — Data Analytics and AI professional."
                    className="w-36 h-36 md:w-44 md:h-44 rounded-full border-4 border-accent shadow-neon object-cover"
                    loading="lazy"
                    onError={e => (e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='176' height='176' viewBox='0 0 176 176'%3E%3Ccircle cx='88' cy='88' r='88' fill='%23333'/%3E%3Ctext x='88' y='96' font-family='Arial' font-size='18' fill='white' text-anchor='middle'%3EKNC%3C/text%3E%3C/svg%3E")}
                  />
                  <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-surface2 text-accent font-grotesk font-semibold text-sm shadow-neon border border-accent">
                    Kumar Naidu Chukka
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <Badge color="accent2">Vizianagaram, India (IST)</Badge>
                  <a
                    href="https://linkedin.com/in/kumarnaiduchukka"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary hover:text-accent"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href="https://github.com/KumarNaiduChukka"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary hover:text-accent2"
                    aria-label="GitHub"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href="mailto:chukkakumar222@gmail.com"
                    className="text-secondary hover:text-highlight"
                    aria-label="Email"
                  >
                    <Mail size={18} />
                  </a>
                </div>
              </div>
              <div className="flex-1 flex flex-col items-center md:items-start gap-4">
                <motion.h1
                  className="font-grotesk text-3xl md:text-4xl font-bold text-accent text-center md:text-left"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {tagline}
                </motion.h1>
                <p className="text-lg text-secondary max-w-xl text-center md:text-left">
                  {BIO[0]}
                </p>
                <div className="flex flex-wrap gap-3 mt-2">
                  <Button asChild variant="primary">
                    <a href="#portfolio">View Projects</a>
                  </Button>
                  <Button asChild variant="secondary" className="border-highlight">
                    <a
                      href="https://drive.google.com/file/d/1kZbqQqgG9pQe6lo5L2vBq7L6S5F4c5oU/view"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Download className="mr-1" size={18} /> Download CV
                    </a>
                  </Button>
                  <Button asChild variant="ghost">
                    <a href="#contact">Contact Me</a>
                  </Button>
                </div>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="w-full"
            >
              <Hero3D />
            </motion.div>
            <CredibilityStrip />
            <ValueProps />
          </div>
        </section>
        {/* About */}
        <section
          id="about"
          className="max-w-5xl mx-auto px-4 py-16 md:py-20 space-y-8"
        >
          <h2 className="font-grotesk text-2xl font-bold text-accent mb-2">About</h2>
          <div className="space-y-4 text-secondary text-lg">
            <p>{BIO[1]}</p>
            <ul className="list-disc pl-6 text-base">
              <li>
                <strong className="text-accent2">Location:</strong> Vizianagaram, Andhra Pradesh, India (IST)
              </li>
              <li>
                <strong className="text-accent2">Focus:</strong> Analytics storytelling, KPI dashboards, explainable ML, GenAI/RAG/agent workflows
              </li>
              <li>
                <strong className="text-accent2">Tooling:</strong> Python, SQL, Power BI, Scikit-learn, TensorFlow/Keras, NLTK, IBM Cloud, AWS (S3, Lambda), Streamlit
              </li>
              <li>
                <strong className="text-accent2">How I work:</strong> {HOW_I_WORK[0]}
              </li>
            </ul>
          </div>
        </section>
        {/* Skills */}
        <section
          id="skills"
          className="bg-surface py-16 md:py-20 border-y border-surface2"
        >
          <div className="max-w-6xl mx-auto px-4 space-y-6">
            <h2 className="font-grotesk text-2xl font-bold text-accent mb-2">Skills</h2>
            <SkillsGrid />
          </div>
        </section>
        {/* Services */}
        <section
          id="services"
          className="max-w-6xl mx-auto px-4 py-16 md:py-20 space-y-8"
        >
          <h2 className="font-grotesk text-2xl font-bold text-accent mb-2">Services</h2>
          <ServicesGrid />
        </section>
        {/* Portfolio */}
        <section
          id="portfolio"
          className="bg-surface2 py-16 md:py-20 border-y border-surface2"
        >
          <div className="max-w-6xl mx-auto px-4 space-y-8">
            <h2 className="font-grotesk text-2xl font-bold text-accent mb-2">
              Portfolio
            </h2>
            <ProjectsGrid />
          </div>
        </section>
        {/* Experience */}
        <section
          id="experience"
          className="max-w-6xl mx-auto px-4 py-16 md:py-20 space-y-8"
        >
          <h2 className="font-grotesk text-2xl font-bold text-accent mb-2">
            Experience
          </h2>
          <Timeline />
        </section>
        {/* Education */}
        <section
          id="education"
          className="bg-surface py-16 md:py-20 border-y border-surface2"
        >
          <div className="max-w-6xl mx-auto px-4 space-y-8">
            <h2 className="font-grotesk text-2xl font-bold text-accent mb-2">
              Education
            </h2>
            <Education />
          </div>
        </section>
        {/* Certifications */}
        <section
          id="certifications"
          className="max-w-6xl mx-auto px-4 py-16 md:py-20 space-y-8"
        >
          <h2 className="font-grotesk text-2xl font-bold text-accent mb-2">
            Certifications
          </h2>
          <CertificationsGrid />
        </section>
        {/* Contact */}
        <section
          id="contact"
          className="bg-surface2 py-16 md:py-20 border-t border-surface2"
        >
          <div className="max-w-4xl mx-auto px-4 space-y-8">
            <h2 className="font-grotesk text-2xl font-bold text-accent mb-2">
              Contact
            </h2>
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-accent" />
                  <Badge color="accent2">
                    Vizianagaram, Andhra Pradesh, India (IST)
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={18} className="text-accent" />
                  <Button
                    variant="ghost"
                    size="sm"
                    type="button"
                    className="text-accent2"
                    onClick={() => {
                      navigator.clipboard.writeText("chukkakumar222@gmail.com");
                    }}
                    aria-label="Copy email"
                  >
                    chukkakumar222@gmail.com
                  </Button>
                  <a
                    href="mailto:chukkakumar222@gmail.com"
                    className="text-accent2 hover:text-highlight"
                  >
                    Send Email
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Linkedin size={18} className="text-accent" />
                  <a
                    href="https://linkedin.com/in/kumarnaiduchukka"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent2 hover:text-highlight"
                  >
                    linkedin.com/in/kumarnaiduchukka
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Github size={18} className="text-accent" />
                  <a
                    href="https://github.com/KumarNaiduChukka"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent2 hover:text-highlight"
                  >
                    github.com/KumarNaiduChukka
                  </a>
                </div>
              </div>
              <div className="flex-1">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <BackToTopButton />
      <Footer />
    </div>
  );
}