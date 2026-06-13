import React, { useState, useEffect } from 'react';
import { GALLERY_ITEMS } from '../data/mockData';
import type { GalleryItem } from '../data/mockData';
import { Lightbox } from '../components/Lightbox';

export const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [filteredItems, setFilteredItems] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [lightboxIndex, setLightboxIndex] = useState<number>(-1);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  useEffect(() => {
    if (activeFilter === 'ALL') {
      setFilteredItems(GALLERY_ITEMS);
    } else {
      setFilteredItems(GALLERY_ITEMS.filter(item => item.category === activeFilter));
    }
  }, [activeFilter]);

  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter);
    setLightboxIndex(-1);
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  const currentItem = lightboxIndex >= 0 && lightboxIndex < filteredItems.length 
    ? filteredItems[lightboxIndex] 
    : null;

  const filters = ['ALL', 'BRIDAL', 'CEREMONIES', 'VENUES', 'CANDID', 'EDITORIAL'];

  return (
    <div className="w-full min-h-screen pt-[100px] md:pt-[120px] pb-section-gap bg-background dark:bg-zinc-900 transition-colors duration-300">
      {/* Page Header */}
      <header className="py-12 md:py-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center animate-fade-in">
        <h1 className="font-display-lg text-[40px] md:text-display-lg text-primary dark:text-inverse-primary mb-stack-md font-bold leading-tight">
          Curated Gallery
        </h1>
        <p className="font-body-lg text-base md:text-body-lg text-on-surface-variant dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed">
          A timeless collection of cinematic moments, capturing the essence of luxury Indian weddings through an editorial and artistic lens.
        </p>
      </header>

      {/* Filter System */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-12">
        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => handleFilterClick(filter)}
              className={`px-6 py-2 border font-label-caps text-[11px] uppercase tracking-widest rounded-full cursor-pointer transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-primary border-primary text-surface dark:bg-secondary-fixed dark:border-secondary-fixed dark:text-on-secondary-fixed font-bold'
                  : 'bg-surface text-primary border-outline/30 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700 hover:border-primary dark:hover:border-zinc-500'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Layout Gallery */}
      <main className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center text-on-surface-variant dark:text-zinc-400 font-body-lg">
            No moments found in this category.
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => openLightbox(index)}
                className="gallery-item break-inside-avoid ambient-shadow group cursor-pointer border border-outline-variant/10 dark:border-zinc-800 bg-surface dark:bg-zinc-800/30 overflow-hidden transition-all duration-300 animate-fade-in"
              >
                <div className="relative overflow-hidden aspect-[4/5]">
                  <img
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                    src={item.image}
                    loading="lazy"
                  />
                  <div className="portfolio-overlay bg-black/20 flex items-center justify-center">
                    <span className="px-4 py-2 bg-black/40 backdrop-blur-md text-white border border-white/20 font-label-caps text-[10px] tracking-widest uppercase rounded-full">
                      View Photo
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-surface dark:bg-zinc-800 border-t border-outline-variant/10 dark:border-zinc-800 text-center transition-colors duration-300">
                  <span className="font-label-caps text-[10px] tracking-wider text-on-surface-variant dark:text-zinc-400 uppercase font-semibold">
                    {item.category}
                  </span>
                  <h3 className="font-headline-md text-sm mt-1 text-primary dark:text-primary-fixed truncate">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Lightbox Overlay */}
      {currentItem && (
        <Lightbox
          isOpen={isLightboxOpen}
          imageSrc={currentItem.image}
          imageTitle={currentItem.title}
          onClose={() => setIsLightboxOpen(false)}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      )}
    </div>
  );
};
