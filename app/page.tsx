'use client';

import { useState } from 'react';
import Navigation from '@/components/navigation';
import Hero from '@/components/hero';
import Notes from '@/components/notes';
import Exercises from '@/components/exercises';
import About from '@/components/about';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-background">
      <Navigation
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {activeSection === 'home' && <Hero setActiveSection={setActiveSection} />}
      {activeSection === 'notes' && <Notes />}
      {activeSection === 'exercises' && <Exercises />}
      {activeSection === 'about' && <About />}
    </div>
  );
}
