
import React, { useState, useMemo } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { Link } from 'react-router-dom';
import { allTestimonials, Review } from '../data/reviewsData';

const ReviewCard: React.FC<{ review: Review }> = ({ review }) => (
  <div 
    className="relative aspect-square rounded-lg overflow-hidden shadow-2xl group cursor-pointer"
    role="article"
    aria-label={`Review from ${review.name}`}
  >
    <img 
      src={review.images[0]} 
      alt={`Catering for ${review.event}`}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110" 
    />
    
    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent transition-all duration-300 group-hover:from-charcoal/90 group-hover:via-charcoal/60"></div>
    
    {/* Default state content */}
    <div className="relative h-full flex flex-col justify-end p-3 md:p-6 text-white text-left opacity-100 group-hover:opacity-0 transition-opacity duration-300 ease-in-out">
      <h3 className="font-playfair text-base md:text-2xl font-bold leading-tight">{review.name}</h3>
      <p className="text-xs md:text-sm uppercase tracking-widest text-gold/80">{review.event}</p>
    </div>

    {/* Hover state content */}
    <div className="absolute inset-0 flex flex-col justify-end p-3 md:p-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
      <div className="flex text-gold text-base md:text-xl mb-1 md:mb-2" aria-label="5 out of 5 stars">
        {'★★★★★'.split('').map((_, i) => <span key={i} aria-hidden="true">★</span>)}
      </div>
      <p className="font-inter italic text-xs md:text-sm mb-2 md:mb-4">
        "{review.text.substring(0, 50)}..."
      </p>
      <div className="mt-1 md:mt-2 inline-block px-2 py-1 md:px-4 md:py-2 border border-white/50 rounded-full text-xs md:text-sm font-semibold">
        Click for details
      </div>
    </div>
  </div>
);

const ReviewsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [visibleCount, setVisibleCount] = useState(6);

  const categories = useMemo(() => ['All', ...Array.from(new Set(allTestimonials.map(t => t.event)))], []);

  const filteredTestimonials = useMemo(() => {
    if (activeFilter === 'All') {
      return allTestimonials;
    }
    return allTestimonials.filter(t => t.event === activeFilter);
  }, [activeFilter]);

  const visibleTestimonials = filteredTestimonials.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prevCount => prevCount + 6);
  };
  
  const handleFilterChange = (category: string) => {
    setActiveFilter(category);
    setVisibleCount(6);
  };

  return (
    <div className="pt-24 bg-blush">
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 text-charcoal">What Our Clients Say</h1>
            <p className="text-center max-w-3xl mx-auto text-gray-600 font-inter">Real stories from people who trusted Kitchen360 to make their occasions unforgettable.</p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="flex justify-center flex-wrap gap-2 md:gap-4 my-12">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => handleFilterChange(category)}
                  className={`px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                    activeFilter === category ? 'bg-gold text-charcoal shadow-md' : 'bg-white text-charcoal hover:bg-sand'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </AnimatedSection>
          
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            {visibleTestimonials.map((review, index) => (
              <AnimatedSection key={`${review.id}-${index}`}>
                <Link to={`/reviews/${review.id}`} className="h-full block" aria-label={`View details of review from ${review.name}`}>
                  <ReviewCard review={review} />
                </Link>
              </AnimatedSection>
            ))}
          </div>

          {visibleCount < filteredTestimonials.length && (
            <AnimatedSection>
              <div className="text-center mt-16">
                <button 
                  onClick={handleLoadMore}
                  className="bg-gold text-charcoal font-semibold py-3 px-8 rounded-full hover:bg-terracotta transition-colors duration-300 transform active:scale-95"
                >
                  Load More Reviews
                </button>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>
    </div>
  );
};

export default ReviewsPage;