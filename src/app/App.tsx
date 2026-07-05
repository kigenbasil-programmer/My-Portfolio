import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="relative overflow-hidden bg-gradient-to-br from-muted/30 via-muted/20 to-muted/30 border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <p className="text-2xl bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 bg-clip-text text-transparent mb-2">
                Basil Kigen
              </p>
              <p className="text-sm text-muted-foreground">
                BBIT Professional & Tech Innovator
              </p>
            </div>

            <div className="text-center md:text-right">
              <p className="text-sm text-muted-foreground mb-1">
                &copy; 2026 Basil Kigen. All rights reserved.
              </p>
              <p className="text-xs text-muted-foreground">
                Built with React & Tailwind CSS
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}