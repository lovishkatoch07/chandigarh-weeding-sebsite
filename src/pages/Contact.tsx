import React, { useState } from 'react';
import { STUDIO_DETAILS } from '../data/mockData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    names: '',
    email: '',
    phone: '',
    date: '',
    venue: '',
    service: '',
    details: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct the WhatsApp message URL
    const whatsappText = `Hello! I would like to submit a wedding photography inquiry.

*Couple's Names*: ${formData.names || 'N/A'}
*Email*: ${formData.email || 'N/A'}
*Phone*: ${formData.phone || 'N/A'}
*Event Date*: ${formData.date || 'N/A'}
*Venue/Location*: ${formData.venue || 'N/A'}
*Service Type*: ${formData.service || 'N/A'}
*Vision/Details*: ${formData.details || 'N/A'}`;

    const encodedText = encodeURIComponent(whatsappText);
    const whatsappUrl = `https://wa.me/${STUDIO_DETAILS.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodedText}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    setIsSubmitted(true);
  };

  return (
    <div className="w-full pt-[100px] min-h-screen bg-background dark:bg-zinc-900 transition-colors duration-300">
      {/* Hero Header Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-12 md:py-20 flex flex-col items-center text-center animate-fade-in">
        <h1 className="font-display-lg text-[40px] md:text-display-lg text-primary dark:text-inverse-primary mb-stack-sm font-bold leading-tight select-none">
          Let's Create<br />Something Beautiful
        </h1>
        <p className="font-body-lg text-base md:text-body-lg text-on-surface-variant dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed">
          We take on a limited number of commissions each year to ensure the highest level of service. Inquire below to check availability for your dates.
        </p>
      </section>

      {/* Contact Section with Bento Layout */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pb-section-gap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter relative">
          
          {/* Background Image Integration - hidden on mobile */}
          <div className="lg:col-span-12 h-[300px] md:h-[500px] mb-12 relative overflow-hidden group rounded-sm shadow-sm hidden md:block border border-outline-variant/10 dark:border-zinc-800">
            <img 
              alt="Contact Background" 
              className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-[20s] group-hover:scale-103" 
              src={STUDIO_DETAILS.contactBgImage}
            />
            <div className="absolute inset-0 bg-surface/50 dark:bg-zinc-900/60 backdrop-blur-xs"></div>
          </div>

          {/* Form Card - Overlapping on Desktop */}
          <div className="lg:col-span-7 bg-surface dark:bg-zinc-800/90 dark:backdrop-blur p-6 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-outline-variant/10 dark:border-zinc-700/50 rounded-sm relative md:-mt-[400px] z-10 lg:ml-gutter transition-colors duration-300">
            <h2 className="font-headline-lg text-[26px] md:text-headline-lg text-primary dark:text-inverse-primary mb-8 font-semibold">
              Inquiry Form
            </h2>
            
            {isSubmitted ? (
              <div className="py-12 text-center space-y-4 animate-fade-in">
                <span className="material-symbols-outlined text-5xl text-emerald-500 block">check_circle</span>
                <h3 className="font-headline-md text-lg text-primary dark:text-primary-fixed">Inquiry Sent via WhatsApp!</h3>
                <p className="font-body-md text-sm text-on-surface-variant dark:text-zinc-300 max-w-md mx-auto">
                  A WhatsApp chat window has been opened with your inquiry details. If it didn't open, please check popup blockers or retry below.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2 border border-primary text-primary dark:border-zinc-400 dark:text-zinc-300 text-xs font-label-caps uppercase tracking-widest hover:bg-surface-variant rounded-sm mt-4 cursor-pointer"
                >
                  Fill Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <input 
                      className="input-field peer" 
                      id="names" 
                      placeholder=" " 
                      type="text"
                      value={formData.names}
                      onChange={handleInputChange}
                      required
                    />
                    <label className="input-label" htmlFor="names">COUPLE'S NAMES</label>
                  </div>
                  <div className="relative">
                    <input 
                      className="input-field peer" 
                      id="email" 
                      placeholder=" " 
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                    <label className="input-label" htmlFor="email">EMAIL ADDRESS</label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <input 
                      className="input-field peer" 
                      id="phone" 
                      placeholder=" " 
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                    <label className="input-label" htmlFor="phone">PHONE NUMBER</label>
                  </div>
                  <div className="relative">
                    <input 
                      className="input-field peer" 
                      id="date" 
                      placeholder=" " 
                      type="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                    />
                    <label className="input-label" htmlFor="date">EVENT DATE</label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <input 
                      className="input-field peer" 
                      id="venue" 
                      placeholder=" " 
                      type="text"
                      value={formData.venue}
                      onChange={handleInputChange}
                      required
                    />
                    <label className="input-label" htmlFor="venue">VENUE / LOCATIONS</label>
                  </div>
                  <div className="relative pt-2">
                    <select 
                      className="w-full bg-transparent border-b border-outline-variant/30 text-on-surface dark:text-primary-fixed font-body-md py-3 px-0 focus:ring-0 focus:border-primary appearance-none cursor-pointer focus:outline-none" 
                      id="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      required
                    >
                      <option disabled value="" className="dark:bg-zinc-800">SERVICE TYPE</option>
                      <option value="Full Wedding Coverage" className="dark:bg-zinc-800">Full Wedding Coverage</option>
                      <option value="Pre-Wedding Shoot" className="dark:bg-zinc-800">Pre-Wedding Shoot</option>
                      <option value="Intimate Elopement" className="dark:bg-zinc-800">Intimate Elopement</option>
                    </select>
                  </div>
                </div>

                <div className="relative pt-4">
                  <textarea 
                    className="input-field peer resize-none" 
                    id="details" 
                    placeholder=" " 
                    rows={3}
                    value={formData.details}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                  <label className="input-label" htmlFor="details">TELL US ABOUT YOUR VISION</label>
                </div>

                <div className="pt-4">
                  <button 
                    className="btn-glow bg-primary text-on-primary dark:bg-zinc-700 dark:hover:bg-zinc-600 font-label-caps text-xs uppercase tracking-widest px-8 py-4 hover:bg-primary/90 transition-all duration-300 w-full md:w-auto rounded-sm cursor-pointer active:scale-95" 
                    type="submit"
                  >
                    Submit Inquiry via WhatsApp
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Studio Details & Map Sidebar */}
          <div className="lg:col-span-4 lg:col-start-9 space-y-8 md:mt-8 lg:-mt-[350px] relative z-10 bg-surface/95 dark:bg-zinc-800/90 dark:backdrop-blur p-6 border border-outline-variant/10 dark:border-zinc-700 rounded-sm shadow-lg transition-colors duration-300">
            <div>
              <h3 className="font-headline-md text-[22px] md:text-headline-md text-primary dark:text-inverse-primary mb-4 font-semibold">
                The Studio
              </h3>
              <div className="font-body-md text-sm text-on-surface-variant dark:text-zinc-300 space-y-1">
                {STUDIO_DETAILS.addressLines.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
              <div className="mt-6 font-body-md text-sm text-on-surface-variant dark:text-zinc-300 space-y-2">
                <p className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[18px] text-primary dark:text-secondary-fixed block">mail</span> 
                  <span className="truncate">{STUDIO_DETAILS.email}</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[18px] text-primary dark:text-secondary-fixed block">phone</span> 
                  <span>{STUDIO_DETAILS.phone}</span>
                </p>
              </div>
            </div>

            {/* Stylized Map Image */}
            <div className="w-full h-[200px] bg-surface-container dark:bg-zinc-900/50 rounded-sm relative overflow-hidden group border border-outline-variant/20 dark:border-zinc-800">
              <img 
                alt={STUDIO_DETAILS.mapAlt} 
                className="w-full h-full object-cover filter grayscale opacity-70 group-hover:opacity-90 dark:opacity-40 dark:group-hover:opacity-60 transition-all duration-500" 
                src={STUDIO_DETAILS.mapImage}
              />
              <div className="absolute inset-0 border border-outline-variant/10 dark:border-zinc-800 pointer-events-none"></div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-label-caps text-[10px] text-on-surface-variant dark:text-zinc-400 mb-4 uppercase tracking-widest font-semibold">
                Connect
              </h4>
              <div className="flex gap-4">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-outline-variant/30 dark:border-zinc-700 flex items-center justify-center text-primary dark:text-zinc-300 hover:bg-primary hover:text-on-primary dark:hover:bg-zinc-700 transition-colors duration-300"
                  aria-label="Instagram Profile"
                >
                  <span className="material-symbols-outlined text-[18px] block">photo_camera</span>
                </a>
                <a 
                  href="https://pinterest.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-outline-variant/30 dark:border-zinc-700 flex items-center justify-center text-primary dark:text-zinc-300 hover:bg-primary hover:text-on-primary dark:hover:bg-zinc-700 transition-colors duration-300"
                  aria-label="Pinterest Profile"
                >
                  <span className="material-symbols-outlined text-[18px] block">movie</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};
