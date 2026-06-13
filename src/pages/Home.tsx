import React, { useState, useEffect, useRef } from 'react';
import { HERO_SLIDES, GALLERY_ITEMS } from '../data/mockData';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  // Carousel timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for fade-up and text-reveal elements
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fadeElements = entry.target.querySelectorAll('.fade-up-element');
          fadeElements.forEach((el) => el.classList.add('is-visible'));

          const revealTexts = entry.target.querySelectorAll('.text-reveal');
          revealTexts.forEach((el) => el.classList.add('is-visible'));
          
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('.section-observe');
    sections.forEach((sec) => observer.observe(sec));

    return () => {
      sections.forEach((sec) => observer.unobserve(sec));
    };
  }, []);

  // Quick fade in for hero content on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const heroElements = document.querySelectorAll('#hero-content .fade-up-element');
      heroElements.forEach((el) => el.classList.add('is-visible'));
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative h-[90vh] min-h-[650px] md:h-screen md:min-h-[800px] w-full flex items-center justify-center overflow-hidden bg-zinc-950"
        id="home"
      >
        {/* Background Image Carousel */}
        <div 
          className="absolute inset-0 w-full h-full" 
          style={{ 
            transform: `translateY(${scrollY * 0.3}px) scale(1.05)`,
            transition: 'transform 0.1s ease-out'
          }}
        >
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 w-full h-full transition-opacity duration-[2000ms] ease-in-out ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img 
                alt={slide.alt} 
                className="w-full h-full object-cover object-center" 
                src={slide.image}
              />
            </div>
          ))}
          {/* Subtle dark gradient overlay for typography readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div 
          id="hero-content"
          className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto flex flex-col items-center mt-20"
        >
          <h1 className="font-display-lg text-[40px] md:text-display-lg text-white mb-stack-md drop-shadow-xl font-bold leading-tight select-none">
            Capturing Love Stories,<br/>
            <span className="italic font-light text-zinc-200">One Frame at a Time</span>
          </h1>
          <p className="font-body-lg text-base md:text-body-lg text-zinc-300 mb-stack-lg max-w-2xl delay-100 fade-up-element drop-shadow-md">
            Artisanal wedding photography for those who appreciate cinematic storytelling, luxury visual designs, and timeless elegance.
          </p>
          <button 
            onClick={() => onNavigate('contact')}
            className="btn-glow inline-flex items-center justify-center px-8 py-4 bg-secondary-fixed text-on-secondary-fixed font-label-caps text-xs uppercase tracking-widest hover:bg-secondary-fixed-dim transition-all duration-300 rounded-sm hover:scale-105 active:scale-95 group delay-200 fade-up-element shadow-lg cursor-pointer"
          >
            Book Your Wedding Shoot
            <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform text-sm">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* About Us / Philosophy Section */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface dark:bg-zinc-900 transition-colors duration-300 section-observe">
        <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-6 order-2 md:order-1 fade-up-element">
            <span className="font-label-caps text-xs text-on-surface-variant dark:text-zinc-400 uppercase tracking-widest block font-semibold">
              The Philosophy
            </span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-[28px] md:text-headline-lg text-primary dark:text-inverse-primary text-reveal leading-tight">
              Preserving the <span className="italic text-on-surface-variant dark:text-zinc-400 font-light">ephemeral magic</span> of your most important day.
            </h2>
            <p className="font-body-lg text-base md:text-body-lg text-on-surface-variant dark:text-zinc-300 max-w-lg leading-relaxed">
              We believe every wedding is a unique piece of art. Our approach blends editorial elegance with candid emotion, ensuring your memories are not just documented, but beautifully crafted into a visual legacy that stands the test of time.
            </p>
            {/* Greyscale floating badge detail */}
            <div className="pt-4 ambient-float hidden md:block">
              <img 
                alt="Studio Details Detail Shot" 
                className="w-28 h-28 object-cover rounded-full filter grayscale opacity-70 border border-outline-variant/30 dark:border-zinc-800" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDEk3Xi4If-6YMs03INHEA_nBis_tOir2qyWRrP2aTFyhFmSsqiQIeT6-nyAZK-opiHXDDg4E2-Dt_1AKm18T0gcOt7RkqZSMbK_L6WQFOpIIcLiOdo3RYsSMrwiHQJNz_LtzNm-e5Y46cTyXCCXyWCzk-Y5F8f6GwTaBJVuWCwbt9rFiJk0cBFy0Rr54d-1csBUAWsqhJETb-N2oNXHYvCrfTmXSimKvYyg3QsxRtfrEy68qA1UqGJGrjUW-PWu-gTgeHq-Mi1OY"
              />
            </div>
          </div>

          {/* Portrait Image Column */}
          <div className="order-1 md:order-2 relative fade-up-element delay-200">
            <div className="aspect-[3/4] overflow-hidden rounded-sm ambient-shadow group border border-outline-variant/20 dark:border-zinc-800">
              <img 
                alt="Editorial portrait of a bride" 
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBf2yri7PIPgbd2FwogwHvH0my1ZJe9T9rMPXjbLyFdbskKElOj49wGWePCn7iI4Oa5NVKsnEHh13NeDCaba3_anQQ-jv3rcdfk_D5x2xUm0iYeiA_JMDkVM1bpL6-kmeoShGOggwm5jKRx_ElBBPiLr16uaMjatQZ5v2m9gfiXxKfXU5nR15dGNM-8Tnhost7wDwsviTi-6_Jm_BUDtc6sC1xSM9RUbyEkeUvY8P4IxsT2ob4kIX779B8fiT9k9vjhjakZ5_xqO5o"
              />
              <div className="portfolio-overlay"></div>
            </div>
            {/* Decorative bottom corner border */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-l border-b border-primary/20 dark:border-zinc-700/30 -z-10 hidden md:block"></div>
          </div>
        </div>
      </section>

      {/* Gallery Preview / Moments of Joy Section */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-low dark:bg-zinc-950 transition-colors duration-300 section-observe">
        <div className="max-w-container-max mx-auto text-center mb-16 fade-up-element">
          <span className="font-label-caps text-xs text-on-surface-variant dark:text-zinc-400 uppercase tracking-widest block font-semibold mb-2">
            Curated Portfolio
          </span>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-[28px] md:text-headline-lg text-primary dark:text-inverse-primary text-reveal leading-tight">
            Moments of <span className="italic text-on-surface-variant dark:text-zinc-400 font-light">Joy</span>
          </h2>
        </div>

        {/* 3 Columns Preview Grid */}
        <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {GALLERY_ITEMS.slice(0, 3).map((item, index) => (
            <div 
              key={item.id}
              onClick={() => onNavigate('gallery')}
              className={`aspect-square overflow-hidden rounded-sm ambient-shadow group relative cursor-pointer border border-outline-variant/10 dark:border-zinc-800 fade-up-element transition-all duration-300`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <img 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105" 
                src={item.image}
              />
              {/* Cover overlay on hover */}
              <div className="portfolio-overlay bg-black/30 flex items-center justify-center">
                <span className="px-5 py-2.5 bg-white/10 backdrop-blur-md text-white border border-white/20 font-label-caps text-[10px] tracking-widest uppercase rounded-full transform scale-90 group-hover:scale-100 transition-all duration-300">
                  View Story
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center fade-up-element">
          <button
            onClick={() => onNavigate('gallery')}
            className="px-8 py-4 border border-primary text-primary dark:border-zinc-400 dark:text-zinc-300 hover:bg-primary hover:text-on-primary dark:hover:bg-zinc-800 dark:hover:text-white transition-all duration-300 font-label-caps text-xs uppercase tracking-widest rounded-sm cursor-pointer"
          >
            Explore Full Gallery
          </button>
        </div>
      </section>
    </div>
  );
};
