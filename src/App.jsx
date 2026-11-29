import { useState } from 'react';
import Masthead from './components/Masthead.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import About from './components/About.jsx';
import Work from './components/Work.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Quote from './components/Quote.jsx';
import ContactModal from './components/ContactModal.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);
  const closeContact = () => setContactOpen(false);

  return (
    <>
      <Masthead onOpenContact={openContact} />
      <main id="top">
        <Hero onOpenContact={openContact} />
        <Marquee />
        <About />
        <Work />
        <Skills />
        <Experience onOpenContact={openContact} />
        <Quote />
      </main>
      <Footer onOpenContact={openContact} />
      <ContactModal open={contactOpen} onClose={closeContact} />
    </>
  );
}
