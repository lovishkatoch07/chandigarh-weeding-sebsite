import React, { useState, useEffect } from 'react';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    // Initial load check
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) return savedTheme === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleLinkClick = (id: string) => {
    onPageChange(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      id="main-nav"
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled 
          ? 'py-3 bg-surface/90 dark:bg-zinc-900/90 backdrop-blur-xl border-outline-variant/30 dark:border-zinc-800 shadow-sm' 
          : 'py-5 bg-transparent border-transparent'
      }`}
    >
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-1 max-w-container-max mx-auto">
        {/* Brand Logo */}
        <div 
          onClick={() => handleLinkClick('home')}
          className="font-headline-md text-headline-md tracking-tight font-semibold text-primary dark:text-inverse-primary cursor-pointer hover:opacity-80 transition-all duration-300"
        >
          <span className="hidden md:inline italic font-normal">Chandigarh Best Wedding Photographers</span>
          <span className="inline md:hidden italic font-semibold">CBWP</span>
        </div>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-8 font-body-md text-body-md uppercase tracking-widest">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`nav-link text-[13px] font-medium transition-colors cursor-pointer py-1 ${
                currentPage === link.id 
                  ? 'active text-primary dark:text-secondary-fixed' 
                  : 'text-on-surface-variant dark:text-zinc-400 hover:text-primary dark:hover:text-secondary-fixed'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Actions Menu */}
        <div className="flex items-center gap-4">
          {/* Dark Mode Toggle */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 text-on-surface-variant dark:text-zinc-400 hover:text-primary dark:hover:text-secondary-fixed transition-colors focus:outline-none"
            aria-label="Toggle dark mode"
          >
            <span className="material-symbols-outlined text-[22px] block">
              {darkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Book Now Button (Desktop) */}
          <button 
            onClick={() => handleLinkClick('contact')}
            className="btn-glow hidden md:inline-flex px-6 py-3 bg-primary text-on-primary dark:bg-zinc-800 dark:text-primary-fixed dark:hover:bg-zinc-700 font-label-caps text-[11px] uppercase tracking-widest hover:bg-on-surface-variant transition-all duration-300 rounded-sm shadow-sm active:scale-95"
          >
            Book Now
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-primary dark:text-inverse-primary p-2 focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            <span className="material-symbols-outlined text-2xl block">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Slide-down Menu */}
      <div 
        className={`lg:hidden absolute top-full left-0 w-full bg-surface dark:bg-zinc-900 border-b border-outline-variant/30 dark:border-zinc-800 transition-all duration-300 ease-in-out ${
          isMobileMenuOpen 
            ? 'opacity-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="px-margin-mobile py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`text-left font-body-md text-sm uppercase tracking-widest py-2 border-b border-outline-variant/10 dark:border-zinc-800/50 ${
                currentPage === link.id 
                  ? 'text-primary dark:text-secondary-fixed font-bold' 
                  : 'text-on-surface-variant dark:text-zinc-400'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button 
            onClick={() => handleLinkClick('contact')}
            className="mt-2 w-full py-4 text-center bg-primary text-on-primary dark:bg-zinc-800 dark:text-primary-fixed font-label-caps text-xs uppercase tracking-widest rounded-sm shadow-sm"
          >
            Book Now
          </button>
        </div>
      </div>
    </header>
  );
};
