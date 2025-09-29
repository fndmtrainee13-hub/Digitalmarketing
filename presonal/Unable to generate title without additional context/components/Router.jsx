import { useState, useEffect } from 'react';
import Navigation from './Navigation';
import Hero from './Hero';
import About from './About';
import Skills from './Skills';
import Services from './Services';
import Projects from './Projects';
import Experience from './Experience';
import Education from './Education';
import Certificates from './Certificates';
import Contact from './Contact';
import AdminRoute from '../admin/AdminRoute';
import AdminInterface from '../admin/AdminInterface';

const Router = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Admin route - full page admin interface
  if (currentPath === '/admin') {
    return <AdminRoute />;
  }

  // Main portfolio with floating admin button
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Experience />
      <Education />
      <Certificates />
      <Contact />
      <AdminInterface />
    </div>
  );
};

export default Router;
