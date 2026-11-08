import { useEffect } from 'react';
import Hero from '../sections/Hero';
import Projects from '../sections/Projects';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Experience from '../sections/Experience';
import Contact from '../sections/Contact';

export default function Home() {
  useEffect(() => {
    document.title = 'Hamse Saed — Software Engineer & Full-Stack Developer';
  }, []);

  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}
