import React from 'react';

interface FooterProps {
  onPageChange: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onPageChange }) => {
  const handlePageClick = (pageId: string) => {
    onPageChange(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-primary-container dark:bg-zinc-950 border-t border-outline-variant/10 dark:border-zinc-800 transition-colors duration-300">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-24 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-gutter">
        {/* Brand Column */}
        <div className="space-y-6">
          <h3 
            onClick={() => handlePageClick('home')}
            className="font-headline-md text-headline-md italic text-surface dark:text-inverse-primary cursor-pointer hover:opacity-80 transition-opacity w-max"
          >
            CBWP
          </h3>
          <p className="font-body-md text-body-md text-on-primary-container/70 dark:text-zinc-400 max-w-xs leading-relaxed">
            Capturing love stories with editorial elegance, luxury aesthetics, and cinematic heritage.
          </p>
          <p className="font-body-md text-sm text-on-primary-container/50 dark:text-zinc-500">
            © 2024 Chandigarh Best Wedding Photographers. All Rights Reserved.
          </p>
        </div>

        {/* Explore Links Column */}
        <div className="flex flex-col space-y-4">
          <span className="font-label-caps text-xs text-on-primary-container/60 dark:text-zinc-400 uppercase tracking-widest mb-2 font-semibold">
            Explore
          </span>
          <button 
            onClick={() => handlePageClick('contact')}
            className="nav-link w-max text-left font-body-md text-sm text-on-primary-container/80 dark:text-zinc-300 hover:text-surface dark:hover:text-secondary-fixed transition-colors opacity-80 hover:opacity-100"
          >
            Studio Location
          </button>
          <button 
            onClick={() => handlePageClick('contact')}
            className="nav-link w-max text-left font-body-md text-sm text-on-primary-container/80 dark:text-zinc-300 hover:text-surface dark:hover:text-secondary-fixed transition-colors opacity-80 hover:opacity-100"
          >
            Inquiry Form
          </button>
          <button 
            onClick={() => handlePageClick('services')}
            className="nav-link w-max text-left font-body-md text-sm text-on-primary-container/80 dark:text-zinc-300 hover:text-surface dark:hover:text-secondary-fixed transition-colors opacity-80 hover:opacity-100"
          >
            Investment & Packages
          </button>
        </div>

        {/* Social Links Column */}
        <div className="flex flex-col space-y-4">
          <span className="font-label-caps text-xs text-on-primary-container/60 dark:text-zinc-400 uppercase tracking-widest mb-2 font-semibold">
            Social Links
          </span>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="nav-link w-max font-body-md text-sm text-on-primary-container/80 dark:text-zinc-300 hover:text-surface dark:hover:text-secondary-fixed transition-colors opacity-80 hover:opacity-100 inline-flex items-center gap-1.5"
          >
            Instagram <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
          </a>
          <a 
            href="https://pinterest.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="nav-link w-max font-body-md text-sm text-on-primary-container/80 dark:text-zinc-300 hover:text-surface dark:hover:text-secondary-fixed transition-colors opacity-80 hover:opacity-100 inline-flex items-center gap-1.5"
          >
            Pinterest <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
          </a>
          <a 
            href="https://youtube.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="nav-link w-max font-body-md text-sm text-on-primary-container/80 dark:text-zinc-300 hover:text-surface dark:hover:text-secondary-fixed transition-colors opacity-80 hover:opacity-100 inline-flex items-center gap-1.5"
          >
            YouTube <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
