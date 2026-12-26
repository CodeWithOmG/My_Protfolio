import React, { useState, useEffect } from 'react';
import { FileText, Settings, Menu, X, Sun, Moon } from 'lucide-react';
import { personalData } from '../data/portfolioData';

export default function Navbar({ theme = 'dark', onToggleTheme, onOpenSplineConfig }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'projects', 'skills', 'experience', 'certifications', 'timeline', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Overview', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Certifications', href: '#certifications', id: 'certifications' },
    { name: 'Journey', href: '#timeline', id: 'timeline' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-end gap-4">

          {/* Desktop Nav Links (centered) */}
          <nav className="hidden md:flex md:absolute md:left-1/2 md:-translate-x-1/2 items-center gap-1 bg-white/70 dark:bg-[#121218]/60 p-1.5 rounded-full border border-black/10 dark:border-white/10 backdrop-blur-md transition-colors">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`px-3 lg:px-4 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${activeSection === link.id
                  ? 'bg-black/10 dark:bg-white/15 text-apple-text shadow-sm'
                  : 'text-apple-muted hover:text-apple-text hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-2.5">

            {/* Light / Dark Mode Toggle */}
            <button
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-apple-muted hover:text-apple-text hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-apple-accent" />}
            </button>



            {/* Resume Button */}
            <a
              href="#contact"
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold apple-button-primary"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Get In Touch</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-lg bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-apple-text"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-apple-accent" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-apple-text"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-black/10 dark:border-white/10 mt-3 px-4 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeSection === link.id
                  ? 'bg-apple-accent/20 text-apple-accent border border-apple-accent/30'
                  : 'text-apple-subtext hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-black/10 dark:border-white/10 flex flex-col gap-2.5">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenSplineConfig(); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-medium text-apple-text"
            >
              <Settings className="w-4 h-4" />
              <span></span>
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl apple-button-primary text-xs font-semibold"
            >
              <FileText className="w-4 h-4" />
              <span>Contact Om</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
