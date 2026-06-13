import React, { useEffect } from 'react';

interface LightboxProps {
  isOpen: boolean;
  imageSrc: string;
  imageTitle: string;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  isOpen,
  imageSrc,
  imageTitle,
  onClose,
  onNext,
  onPrev
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && onNext) onNext();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md transition-opacity duration-300">
      {/* Close Button overlay */}
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 z-[110] p-3 rounded-full bg-white/10 text-white hover:bg-white/20 hover:scale-105 active:scale-95 transition-all duration-300"
        aria-label="Close Lightbox"
      >
        <span className="material-symbols-outlined text-2xl block">close</span>
      </button>

      {/* Navigation Buttons */}
      {onPrev && (
        <button 
          onClick={onPrev}
          className="absolute left-6 z-[110] p-4 rounded-full bg-white/5 text-white hover:bg-white/15 hover:scale-105 active:scale-95 transition-all duration-300"
          aria-label="Previous Image"
        >
          <span className="material-symbols-outlined text-3xl block">chevron_left</span>
        </button>
      )}
      {onNext && (
        <button 
          onClick={onNext}
          className="absolute right-6 z-[110] p-4 rounded-full bg-white/5 text-white hover:bg-white/15 hover:scale-105 active:scale-95 transition-all duration-300"
          aria-label="Next Image"
        >
          <span className="material-symbols-outlined text-3xl block">chevron_right</span>
        </button>
      )}

      {/* Media Container */}
      <div 
        className="relative max-w-[90vw] max-h-[85vh] flex flex-col items-center justify-center animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <img 
          src={imageSrc} 
          alt={imageTitle}
          className="max-w-full max-h-[75vh] object-contain rounded-sm shadow-2xl border border-white/10"
        />
        
        {/* Caption */}
        <div className="mt-4 text-center px-4">
          <h4 className="font-headline-md text-base text-zinc-100 tracking-wide">
            {imageTitle}
          </h4>
        </div>
      </div>
    </div>
  );
};
