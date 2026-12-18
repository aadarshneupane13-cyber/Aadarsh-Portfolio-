import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Photography } from './components/Photography';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#09090b] text-[#fafafa]">
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <Navbar />

        <main id="main" className="flex-grow">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Photography />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
