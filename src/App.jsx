import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import ArchitectureVisualizer from './components/ArchitectureVisualizer';
import RagPlayground from './components/RagPlayground';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import InteractiveCanvasBackground from './components/InteractiveCanvasBackground';

export default function App() {
  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 relative overflow-x-hidden selection:bg-cyan-500 selection:text-black">
      {/* Interactive Cursor-Linked Dynamic Particle Background */}
      <InteractiveCanvasBackground />

      {/* Top Header Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <Skills />
        <ArchitectureVisualizer />
        <Projects />
        {/* <RagPlayground /> */}
        <Experience />
        {/* <Contact /> */}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
