
import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { Link } from 'react-router-dom';

const eventDetails = [
  {
    name: 'Weddings',
    img: 'https://i.ibb.co/QFT8BLb3/1756219632067.jpg',
    description: 'From intimate ceremonies to grand receptions, we provide bespoke menus and flawless service to make your wedding day unforgettable. Our team works with you to create a culinary experience that perfectly complements your love story.',
    ctaText: 'Book Your Wedding Catering',
  },
  {
    name: 'Corporate Events',
    img: 'https://i.ibb.co/7d2sv6dr/1756219732630.jpg',
    description: 'Impress your clients and colleagues with our sophisticated corporate catering. Whether it\'s a product launch, a holiday party, or a formal gala, we deliver professional service and exceptional cuisine that reflects your brand\'s excellence.',
    ctaText: 'Plan a Corporate Event',
  },
  {
    name: 'Private Dinners',
    img: 'https://i.ibb.co/p6YT0PJG/1756542352867.jpg',
    description: 'Perfect for intimate occasions, birthdays, anniversaries, or exclusive gatherings. We curate custom menus and create a private fine-dining experience in the comfort of your chosen venue.',
    ctaText: 'Book a Private Dinner',
  },
   {
    name: 'Birthdays & Celebrations',
    img: 'https://i.ibb.co/3Y9PdQHL/1756219500672.jpg',
    description: 'Mark your milestones with fantastic food. We cater for birthdays, anniversaries, and all of life\'s special moments with menus that are both fun and sophisticated, ensuring your celebration is a hit with guests of all ages.',
    ctaText: 'Plan Your Celebration',
  },
];

const EventsPage: React.FC = () => {
  return (
    <div className="pt-20">
      <section className="relative py-24 md:py-32 bg-charcoal text-white flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('https://i.ibb.co/QFT8BLb3/1756219632067.jpg')"}}></div>
        <div className="absolute inset-0 bg-charcoal/60"></div>
        <div className="relative z-10 text-center">
            <AnimatedSection>
                <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-glow-gold">Catering for All Occasions</h1>
                <p className="mt-4 text-base md:text-lg max-w-2xl mx-auto">No matter the event, we bring the flavor and elegance to make it special.</p>
            </AnimatedSection>
        </div>
      </section>

      <div>
        {eventDetails.map((event, index) => {
          const isDark = event.name === 'Corporate Events' || event.name === 'Birthdays & Celebrations';
          return (
            <section key={event.name} className={`py-16 md:py-20 ${isDark ? 'bg-charcoal text-white' : 'bg-beige'}`}>
              <div className="container mx-auto px-6">
                <AnimatedSection>
                  <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center group">
                    <div className={`overflow-hidden rounded-lg shadow-2xl ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                      <img src={event.img} alt={event.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"/>
                    </div>
                    <div className="space-y-4">
                      <h2 className={`font-playfair text-3xl md:text-4xl font-bold ${isDark ? 'text-beige' : 'text-charcoal'}`}>{event.name}</h2>
                      <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{event.description}</p>
                      <Link to="/contact" className="inline-block bg-transparent border-2 border-gold text-gold font-semibold py-2 px-6 rounded-full hover:bg-gold hover:text-charcoal transition-colors duration-300">
                          {event.ctaText}
                      </Link>
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            </section>
          );
        })}
      </div>

      <section className="relative py-24 bg-charcoal text-white">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{backgroundImage: "url('https://i.ibb.co/yBKVZSfb/1756219692149.jpg')"}}></div>
        <div className="relative z-10 container mx-auto px-6 text-center">
            <AnimatedSection>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold">Make Your Occasion Unforgettable with Kitchen300</h2>
                <Link to="/contact" className="mt-6 inline-block bg-gold text-charcoal font-semibold py-3 px-8 rounded-full hover:bg-terracotta transition-colors duration-300">
                    Get in Touch
                </Link>
            </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default EventsPage;