
import React, { useState, useEffect, useCallback } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import Lightbox from '../components/Lightbox';
import { Link } from 'react-router-dom';

const galleryImages = [
  { src: 'https://i.ibb.co/99DpssJR/1756542354975.jpg', alt: 'Platter of assorted savory canapés and finger foods', category: 'Starters' },
  { src: 'https://i.ibb.co/G4Px0vM0/1756542349177.jpg', alt: 'Plated steak with potatoes and asparagus', category: 'Main Dishes' },
  { src: 'https://i.ibb.co/LXqprvY1/1756219701349.jpg', alt: 'Elegant dessert platter with fruits and macarons', category: 'Desserts' },
  { src: 'https://i.ibb.co/N6mNQfV/1756542359032.jpg', alt: 'Elegantly set dining table for a wedding', category: 'Events' },
  { src: 'https://i.ibb.co/WWpxDmZv/1756542344104.jpg', alt: 'Artfully plated fish main course', category: 'Main Dishes' },
  { src: 'https://i.ibb.co/6J1zxMps/1756219699709.jpg', alt: 'Delicious savory bites served on skewers', category: 'Starters' },
];

interface GalleryItemProps {
  src: string;
  alt: string;
  category: string;
  onClick: () => void;
  isActive: boolean;
}

const GalleryItem: React.FC<GalleryItemProps> = ({ src, alt, category, onClick, isActive }) => {
    return (
        <div 
          className="relative overflow-hidden rounded-xl shadow-lg group cursor-pointer h-full"
          onClick={onClick}
          role="button"
          tabIndex={isActive ? 0 : -1}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick()}
          aria-label={`View image of ${alt}`}
        >
            <img 
                src={src} 
                alt={alt} 
                loading="lazy" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-all duration-300"></div>
        </div>
    );
}

const GallerySection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages[0]) | null>(null);
  const [activeIndex, setActiveIndex] = useState(1); // Start with the second image for effect

  const nextSlide = useCallback(() => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % galleryImages.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + galleryImages.length) % galleryImages.length);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);
  
  return (
    <section id="gallery" className="py-16 md:py-24 bg-beige overflow-hidden">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12">Culinary Creations</h2>
        </AnimatedSection>
        
        <AnimatedSection>
          <div className="relative w-full h-[280px] sm:h-[400px] md:h-[450px] group" style={{ perspective: '1200px' }}>
            <div className="absolute w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
              {galleryImages.map((image, index) => {
                let offset = index - activeIndex;
                const total = galleryImages.length;
                if (Math.abs(offset) > total / 2) {
                  offset = offset > 0 ? offset - total : offset + total;
                }

                const isVisible = Math.abs(offset) <= 1;
                
                const style: React.CSSProperties = {
                  transform: `translateX(${offset * 65}%) scale(${1 - Math.abs(offset) * 0.25}) rotateY(${offset * -10}deg)`,
                  opacity: isVisible ? (offset === 0 ? 1 : 0.5) : 0,
                  zIndex: total - Math.abs(offset),
                  transition: 'all 0.5s ease-out',
                  pointerEvents: isVisible ? 'auto' : 'none',
                };

                return (
                  <div 
                    key={index} 
                    className="absolute w-4/5 sm:w-2/3 md:w-1/2 h-full top-0 left-[10%] sm:left-1/6 md:left-1/4"
                    style={style}
                  >
                    <GalleryItem 
                        {...image} 
                        isActive={offset === 0}
                        onClick={() => {
                          if (offset === 0) {
                              setSelectedImage(image);
                          } else {
                              setActiveIndex(index);
                          }
                        }}
                    />
                  </div>
                );
              })}
            </div>
            
            {/* Controls */}
            <button 
                onClick={prevSlide} 
                className="absolute top-1/2 -left-2 md:-left-5 transform -translate-y-1/2 bg-white/70 backdrop-blur-sm text-charcoal p-2 rounded-full shadow-lg hover:bg-gold transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 z-50"
                aria-label="Previous image"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            <button 
                onClick={nextSlide} 
                className="absolute top-1/2 -right-2 md:-right-5 transform -translate-y-1/2 bg-white/70 backdrop-blur-sm text-charcoal p-2 rounded-full shadow-lg hover:bg-gold transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 z-50"
                aria-label="Next image"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>
          </div>
        </AnimatedSection>

        <AnimatedSection>
            <div className="text-center mt-12">
                <Link to="/gallery" className="inline-block bg-gold text-charcoal font-semibold py-3 px-8 rounded-full hover:bg-terracotta transition-colors duration-300 transform hover:scale-105 active:scale-95">
                    View Full Gallery
                </Link>
            </div>
        </AnimatedSection>
      </div>
      {selectedImage && (
        <Lightbox 
          src={selectedImage.src} 
          alt={selectedImage.alt}
          caption={`${selectedImage.alt} - ${selectedImage.category}`}
          onClose={() => setSelectedImage(null)} 
        />
      )}
    </section>
  );
};

export default GallerySection;
