import React, { useState } from 'react';

// Sample slider data - swap these out with your actual team/office event photos
const galleryItems = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=1200', // Food/Event placeholder matching your snippet context
    alt: 'Team lunch event',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200',
    alt: 'Team collaboration',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1200',
    alt: 'Office celebrations',
  },
];

export default function LifeAtStulo() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? galleryItems.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === galleryItems.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <section className="w-full bg-white select-none">
      <div className="w-full max-w-[1440px] mx-auto px-0 md:px-4">
        
        {/* Main Slider Wrapper */}
        <div className="relative w-full aspect-[21/9] md:aspect-[25/9] min-h-[320px] max-h-[500px] overflow-hidden bg-gray-100 rounded-none md:rounded-2xl shadow-sm">
          
          {/* Active Image Layer */}
          <img
            src={galleryItems[currentIndex].image}
            alt={galleryItems[currentIndex].alt}
            className="w-full h-full object-cover object-center transition-all duration-700 ease-in-out"
          />

          {/* Bottom Purple Navigation Banner */}
          <div className="absolute bottom-0 left-0 right-0 bg-[#8B5CF6] px-6 py-4 md:py-5 flex items-center justify-between text-white backdrop-blur-sm bg-opacity-95 z-10">
            
            {/* Left Side Section Title */}
            <h2 className="text-xl md:text-2xl font-bold tracking-tight pl-2">
              Life at Stulo
            </h2>

            {/* Right Side Rounded Control Arrow Buttons */}
            <div className="flex items-center gap-3 pr-2">
              
              {/* Previous Button */}
              <button
                onClick={handlePrev}
                className="w-8 h-8 md:w-9 md:h-9 rounded-full border border-white border-opacity-40 flex items-center justify-center hover:bg-white hover:bg-opacity-10 active:scale-95 transition-all group"
                aria-label="Previous slide"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-4 h-4 text-white transform group-hover:-translate-x-0.5 transition-transform"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
              </button>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="w-8 h-8 md:w-9 md:h-9 rounded-full border border-white border-opacity-40 flex items-center justify-center hover:bg-white hover:bg-opacity-10 active:scale-95 transition-all group"
                aria-label="Next slide"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-4 h-4 text-white transform group-hover:translate-x-0.5 transition-transform"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}