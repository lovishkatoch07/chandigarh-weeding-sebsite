import React, { useState } from 'react';
import { SERVICES } from '../data/mockData';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);

  const handleCtaClick = (serviceId: string) => {
    if (serviceId === 's1') {
      onNavigate('gallery');
    } else if (serviceId === 's3') {
      // Open mock video player
      setActiveVideoUrl('https://assets.mixkit.co/videos/preview/mixkit-bride-and-groom-holding-hands-during-wedding-ceremony-39886-large.mp4');
    } else {
      onNavigate('contact');
    }
  };

  return (
    <div className="w-full min-h-screen pt-[100px] md:pt-[120px] pb-section-gap bg-background dark:bg-zinc-900 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative h-[55vh] md:h-[70vh] w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-20 md:mb-section-gap animate-fade-in">
        <div className="w-full h-full relative overflow-hidden rounded-sm shadow-ambient border border-outline-variant/10 dark:border-zinc-800">
          <img 
            alt="Cinematic Indian Wedding Couple" 
            className="object-cover w-full h-full absolute inset-0 transform hover:scale-102 transition-transform duration-[10s]" 
            src="https://lh3.googleusercontent.com/aida/AP1WRLt9hWj6Wa0huelMyScAge9xYx0kQ47kLoxzATe1X6Z1xF15pMN4lTUl-FPEItBhkW0NVJOjea5AgKgToOOkSsK2VJfaH4I7hRF-Q_mBWl6N_1_tBuJSAMrA3YcHuFwzbdEudyDsVFiphiY2fQ4LKpV0i9apfrHZf3PN9kx7nUaN2F3MIyRBPAJWCUQzLSy27sdqxcjeaKhRPtYw5C6NqGDZMFQU0ocrdq0arhGR7VpfgLMdU6wXvm7m-74"
          />
          <div className="absolute inset-0 bg-black/30"></div> {/* Subtle dark overlay for text readability */}
          <div className="absolute bottom-0 left-0 p-6 md:p-12 text-on-primary w-full md:w-2/3 space-y-3">
            <p className="font-label-caps text-xs text-secondary-fixed tracking-wider uppercase font-semibold">Our Craft</p>
            <h1 className="font-display-lg text-[32px] md:text-display-lg text-white font-bold leading-tight drop-shadow-md">
              Artisanal Services
            </h1>
            <p className="font-body-lg text-sm md:text-body-lg text-zinc-200 max-w-xl opacity-90 leading-relaxed drop-shadow-sm">
              Documenting your legacy through a blend of editorial precision, cinematic storytelling, and authentic emotion.
            </p>
          </div>
        </div>
      </section>

      {/* Services List (Editorial Alternating Layout) */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop space-y-24 md:space-y-32">
        {SERVICES.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <div 
              key={service.id} 
              className="flex flex-col md:flex-row items-center gap-10 md:gap-gutter"
            >
              {/* Text Side */}
              <div 
                className={`w-full md:w-5/12 flex flex-col justify-center ${
                  isEven ? 'order-2 md:order-1' : 'order-2 pl-0 md:pl-8'
                }`}
              >
                <div className="flex items-end gap-4 mb-4">
                  <span className="font-headline-lg text-4xl text-outline dark:text-zinc-500 font-bold tracking-tight">
                    {service.num}
                  </span>
                  <div className="flex-grow border-b border-outline-variant/30 dark:border-zinc-800 mb-2"></div>
                </div>
                <h2 className="font-headline-lg text-[26px] md:text-headline-lg text-primary dark:text-inverse-primary font-bold leading-snug mb-3">
                  {service.title}
                </h2>
                <p className="font-body-lg text-sm md:text-body-lg text-on-surface-variant dark:text-zinc-300 leading-relaxed mb-6">
                  {service.description}
                </p>
                <div>
                  <button 
                    onClick={() => handleCtaClick(service.id)}
                    className="border border-primary text-primary dark:border-zinc-400 dark:text-zinc-300 dark:hover:bg-zinc-800 px-6 py-3 font-label-caps text-xs uppercase tracking-widest hover:bg-surface-variant transition-colors duration-300 rounded-sm cursor-pointer flex items-center gap-2"
                  >
                    {service.hasPlayIcon && (
                      <span className="material-symbols-outlined text-[16px] block">play_circle</span>
                    )}
                    {service.ctaText}
                  </button>
                </div>
              </div>

              {/* Image Side */}
              <div 
                onClick={() => service.hasPlayIcon && handleCtaClick(service.id)}
                className={`w-full md:w-7/12 overflow-hidden rounded-sm shadow-ambient border border-outline-variant/10 dark:border-zinc-800 h-[300px] md:h-[500px] relative group ${
                  isEven ? 'order-1 md:order-2' : 'order-1'
                } ${service.hasPlayIcon ? 'cursor-pointer' : ''}`}
              >
                <img 
                  alt={service.title} 
                  className="object-cover w-full h-full transition-transform duration-700 ease-in-out group-hover:scale-102" 
                  src={service.image}
                  loading="lazy"
                />
                
                {/* Play Video Trigger Overlay */}
                {service.hasPlayIcon && (
                  <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-surface/90 dark:bg-zinc-900/90 backdrop-blur flex items-center justify-center text-primary dark:text-secondary-fixed shadow-ambient cursor-pointer hover:scale-110 active:scale-95 transition-transform duration-300">
                      <span className="material-symbols-outlined text-2xl md:text-3xl block pl-0.5">play_arrow</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Video Lightbox Player Modal */}
      {activeVideoUrl && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md transition-opacity duration-300">
          <button 
            onClick={() => setActiveVideoUrl(null)}
            className="absolute top-6 right-6 z-[110] p-3 rounded-full bg-white/10 text-white hover:bg-white/20 hover:scale-105 active:scale-95 transition-all duration-300"
            aria-label="Close video player"
          >
            <span className="material-symbols-outlined text-2xl block">close</span>
          </button>
          <div className="relative w-[90vw] md:w-[70vw] max-w-4xl aspect-video rounded-sm overflow-hidden bg-black shadow-2xl border border-white/10 animate-fade-in">
            <video 
              src={activeVideoUrl} 
              className="w-full h-full"
              controls
              autoPlay
            />
          </div>
        </div>
      )}
    </div>
  );
};
