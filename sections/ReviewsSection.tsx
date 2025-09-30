
import React, { useState, useEffect } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { Link } from 'react-router-dom';
import { allTestimonials } from '../data/reviewsData';

const ReviewCard: React.FC<{ review: any }> = ({ review }) => (
  <div 
    className="relative h-64 sm:h-80 rounded-lg overflow-hidden shadow-2xl group cursor-pointer"
    tabIndex={-1}
    role="article"
    aria-label={`Review from ${review.name}`}
  >
    <img 
      src={review.bgImg} 
      alt={`Catering for ${review.event}`}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110" 
    />
    
    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent transition-all duration-300 group-hover:from-charcoal/90 group-hover:via-charcoal/60"></div>
    
    {/* Default state content */}
    <div className="relative h-full flex flex-col justify-end p-6 text-white text-left opacity-100 group-hover:opacity-0 transition-opacity duration-300 ease-in-out">
      <h3 className="font-playfair text-xl md:text-2xl font-bold">{review.name}</h3>
      <p className="text-sm uppercase tracking-widest text-gold/80">{review.event}</p>
    </div>

    {/* Hover state content */}
    <div className="absolute inset-0 flex flex-col justify-end p-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
      <div className="flex text-gold text-xl mb-2" aria-label="5 out of 5 stars">
        {'★★★★★'.split('').map((_, i) => <span key={i} aria-hidden="true">★</span>)}
      </div>
      <p className="font-inter italic text-sm mb-4">
        "{review.text.substring(0, 100)}..."
      </p>
      <div className="mt-2 inline-block px-4 py-2 border border-white/50 rounded-full text-sm font-semibold">
        Click for details
      </div>
    </div>
  </div>
);


const ReviewsSection: React.FC = () => {
    const testimonials = allTestimonials.map(review => ({
        ...review,
        bgImg: review.images[0]
    }));

    const [currentIndex, setCurrentIndex] = useState(0);
    const [slidesToShow, setSlidesToShow] = useState(3);
    
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setSlidesToShow(2);
            } else {
                setSlidesToShow(3);
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Set initial value

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const totalItems = testimonials.length;
    const maxIndex = totalItems > slidesToShow ? totalItems - slidesToShow : 0;

    const nextSlide = () => {
        setCurrentIndex(prevIndex => (prevIndex >= maxIndex ? 0 : prevIndex + 1));
    };

    const prevSlide = () => {
        setCurrentIndex(prevIndex => (prevIndex === 0 ? maxIndex : prevIndex - 1));
    };

  return (
    <section id="reviews" className="py-16 md:py-24 bg-charcoal overflow-hidden">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 text-beige">What Our Clients Say</h2>
          <p className="text-center text-gray-400 mb-12 md:mb-16">Honored to be a part of so many special moments.</p>
        </AnimatedSection>
        
        <AnimatedSection>
            <div className="relative group">
                <div className="overflow-hidden">
                    <div 
                        className="flex transition-transform duration-700 ease-in-out" 
                        style={{ 
                            transform: `translateX(-${currentIndex * (100 / totalItems)}%)`,
                        }}
                    >
                        {testimonials.map((review) => (
                            <div 
                                key={review.id} 
                                className="flex-shrink-0 px-2 md:px-4"
                                style={{ width: `calc(100% / ${slidesToShow})` }}
                            >
                                <Link to={`/reviews/${review.id}`} aria-label={`View details of review from ${review.name}`}>
                                  <ReviewCard review={review} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Controls */}
                <button 
                    onClick={prevSlide} 
                    className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-charcoal/40 text-white p-2 rounded-full hover:bg-gold hover:text-charcoal transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 z-10"
                    aria-label="Previous review"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <button 
                    onClick={nextSlide} 
                    className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-charcoal/40 text-white p-2 rounded-full hover:bg-gold hover:text-charcoal transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 z-10"
                    aria-label="Next review"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ReviewsSection;