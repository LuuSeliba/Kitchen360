import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { allTestimonials } from '../data/reviewsData';
import AnimatedSection from '../components/AnimatedSection';
import Lightbox from '../components/Lightbox';

const ReviewDetailPage: React.FC = () => {
  const { reviewId } = useParams<{ reviewId: string }>();
  const review = allTestimonials.find(r => r.id === reviewId);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!review) {
    return (
      <div className="pt-24 min-h-screen flex flex-col items-center justify-center bg-blush">
        <h1 className="font-playfair text-4xl font-bold">Review Not Found</h1>
        <p className="mt-4 text-gray-600">We couldn't find the review you're looking for.</p>
        <Link to="/reviews" className="mt-8 inline-block bg-gold text-charcoal font-semibold py-3 px-8 rounded-full hover:bg-terracotta transition-colors duration-300">
          Back to All Reviews
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <section className="relative py-24 md:py-32 bg-charcoal text-white flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${review.images[0]})`}}></div>
        <div className="absolute inset-0 bg-charcoal/70"></div>
        <div className="relative z-10 text-center px-6">
            <AnimatedSection>
                <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-glow-gold">{review.name}'s {review.event}</h1>
                <p className="mt-4 text-base md:text-lg max-w-2xl mx-auto">A glimpse into a memorable occasion we were proud to be a part of.</p>
            </AnimatedSection>
        </div>
      </section>
      
      <section className="py-16 md:py-20 bg-blush">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <blockquote className="max-w-3xl mx-auto text-center">
              <p className="font-playfair text-xl sm:text-2xl md:text-3xl italic text-charcoal">"{review.text}"</p>
              <footer className="mt-6 font-semibold text-gold">- {review.name}</footer>
            </blockquote>
          </AnimatedSection>
        </div>
      </section>
      
      <section className="py-16 md:py-20 bg-beige">
        <div className="container mx-auto px-6">
            <AnimatedSection>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-center mb-12">Event Gallery</h2>
            </AnimatedSection>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {review.images.map((image, index) => (
                <AnimatedSection key={index}>
                   <div 
                    className="relative overflow-hidden rounded-lg shadow-lg group aspect-[4/3] cursor-pointer"
                    onClick={() => setSelectedImage(image)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelectedImage(image)}
                    aria-label={`View image ${index + 1} from ${review.name}'s event`}
                   >
                    <img src={image} alt={`Event photo ${index + 1}`} loading="lazy" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-charcoal/60 flex items-center justify-center transition-all duration-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
            <AnimatedSection>
                <div className="text-center mt-16">
                    <Link to="/gallery" className="inline-block bg-gold text-charcoal font-semibold py-3 px-8 rounded-full hover:bg-terracotta transition-colors duration-300">
                        Explore Full Gallery
                    </Link>
                </div>
            </AnimatedSection>
        </div>
      </section>
      {selectedImage && (
        <Lightbox 
          src={selectedImage} 
          alt={`Image from ${review.name}'s event`}
          caption={`${review.name}'s ${review.event}`}
          onClose={() => setSelectedImage(null)} 
        />
      )}
    </div>
  );
};

export default ReviewDetailPage;