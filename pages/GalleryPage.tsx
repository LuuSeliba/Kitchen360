
import React, { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import Lightbox from '../components/Lightbox';

const allImages = [
  // Events
  { src: 'https://i.ibb.co/N6mNQfV/1756542359032.jpg', category: 'Events', alt: 'Elegantly set dining table for a wedding' },
  { src: 'https://i.ibb.co/0Rzd0tKn/1756219505988.jpg', category: 'Events', alt: 'Elaborate buffet station at a corporate event' },
  { src: 'https://i.ibb.co/3mVNH3Yv/1756219575011.jpg', category: 'Events', alt: 'Hot food served in chafing dishes for a large gathering' },
  { src: 'https://i.ibb.co/S4kGdMsT/1756219580472.jpg', category: 'Events', alt: 'Gourmet buffet line with a variety of dishes' },
  { src: 'https://i.ibb.co/HD2H3HJW/1756219585937.jpg', category: 'Events', alt: 'A vibrant selection of food for an event' },
  { src: 'https://i.ibb.co/DDJnjZgF/1756219653662.jpg', category: 'Events', alt: 'Fresh buffet-style food presentation' },
  { src: 'https://i.ibb.co/TBrFpFxc/1756219624709.jpg', category: 'Events', alt: 'Intimate and beautifully set private dinner table' },

  // Main Dishes
  { src: 'https://i.ibb.co/G4Px0vM0/1756542349177.jpg', category: 'Main Dishes', alt: 'Plated steak with potatoes and asparagus' },
  { src: 'https://i.ibb.co/WWpxDmZv/1756542344104.jpg', category: 'Main Dishes', alt: 'Artfully plated fish main course with sauce' },
  
  // Starters
  { src: 'https://i.ibb.co/99DpssJR/1756542354975.jpg', category: 'Starters', alt: 'Platter of assorted savory canapés and finger foods' },
  { src: 'https://i.ibb.co/6J1zxMps/1756219699709.jpg', category: 'Starters', alt: 'Delicious savory bites served on skewers' },
  { src: 'https://i.ibb.co/1Y899KRG/1756219694145.jpg', category: 'Starters', alt: 'Golden crispy spring rolls served on a platter' },
  
  // Desserts
  { src: 'https://i.ibb.co/TXbH6vT/1756542334611.jpg', category: 'Desserts', alt: 'Deconstructed trifle dessert in a glass' },
  { src: 'https://i.ibb.co/LXqprvY1/1756219701349.jpg', category: 'Desserts', alt: 'Elegant dessert platter with fresh fruits, macarons, and pastries' },
];


const categories = ['All', 'Starters', 'Main Dishes', 'Desserts', 'Events'];

const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<(typeof allImages[0]) | null>(null);

  const filteredImages = filter === 'All' ? allImages : allImages.filter(img => img.category === filter);

  return (
    <div className="pt-24">
      <section className="py-16 md:py-20 bg-beige">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4">Our Gallery</h1>
            <p className="text-center max-w-3xl mx-auto text-gray-600 mb-12">A feast for the eyes. Explore our gallery of culinary delights and event stylings.</p>
          </AnimatedSection>

          <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 text-sm md:text-base font-semibold rounded-full transition-all duration-300 ${
                  filter === category ? 'bg-gold text-charcoal shadow-md' : 'bg-white text-charcoal hover:bg-blush'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 md:gap-4">
            {filteredImages.map((image, index) => (
              <AnimatedSection key={`${image.src}-${index}`}>
                <div 
                  className="relative overflow-hidden rounded-lg shadow-lg group aspect-[4/3] cursor-pointer"
                  onClick={() => setSelectedImage(image)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelectedImage(image)}
                  aria-label={`View image of ${image.alt}`}
                >
                  <img src={image.src} alt={image.alt} loading="lazy" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent group-hover:bg-charcoal/70 transition-all duration-500"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white text-sm md:text-lg font-semibold">{image.category}</h3>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      {selectedImage && (
        <Lightbox 
          src={selectedImage.src} 
          alt={selectedImage.alt}
          caption={`${selectedImage.alt} - ${selectedImage.category}`}
          onClose={() => setSelectedImage(null)} 
        />
      )}
    </div>
  );
};

export default GalleryPage;