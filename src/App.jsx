import React, { useEffect } from 'react';
import Background from '../components/Background';
import { Cursor, ScrollProgress } from '../components/FX';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Story from '../components/Story';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ChapterRail from '../components/ChapterRail';
import { initScroll } from '../components/scroll';
import { useFlowPage } from '../components/flow';
import { profile } from '../data/portfolio';

export default function App() {
  useFlowPage();
  useEffect(() => { initScroll(); }, []);

  useEffect(() => {
    document.title = `${profile.name} | ${profile.role}`;
  }, []);

  return (
    <>
      <Background />
      <ScrollProgress />
      <Cursor />
      <Nav />
      <ChapterRail />
      <main>
        <Hero />
        <Story />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
