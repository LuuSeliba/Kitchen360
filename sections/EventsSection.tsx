
import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { Link } from 'react-router-dom';

const events = [
  {
    name: 'Weddings',
    img: 'https://i.ibb.co/QFT8BLb3/1756219632067.jpg',
    description: 'Bespoke menus and flawless service to make your special day unforgettable.'
  },
  {
    name: 'Corporate Events',
    img: 'https://i.ibb.co/7d2sv6dr/1756219732630.jpg',
    description: 'Sophisticated catering that reflects your brand’s excellence and impresses your guests.'
  },
  {
    name: 'Private Dinners',
    img: 'https://i.ibb.co/p6YT0PJG/1756542352867.jpg',
    description: 'Curated fine-dining experiences for intimate and exclusive gatherings.'
  },
  {
    name: 'Special Celebrations',
    img: 'https://i.ibb.co/3Y9PdQHL/1756219500672.jpg',
    description: 'Mark your milestones with fantastic food, from birthdays to anniversaries.'
  },
];

const EventCard: React.FC<{ name: string; img: string; description: string; }> = ({ name, img, description }) => (
    <Link to="/events" className="block relative aspect-square overflow-hidden rounded-lg shadow-lg group">
        <img src={img} alt={name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent transition-all duration-300"></div>
        <div className="absolute inset-0 p-4 flex flex-col justify-end text-white">
            <h3 className="font-playfair text-xl font-bold">{name}</h3>
            <p className="text-sm mt-1 max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-500 ease-in-out">
                {description}
            </p>
        </div>
    </Link>
);


const EventsSection: React.FC = () => {
  return (
    <section id="events" className="py-16 md:py-24 bg-sand">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4">We Cater for Every Occasion</h2>
          <p className="text-center max-w-2xl mx-auto text-gray-600 mb-12 text-sm md:text-base">From intimate gatherings to grand affairs, we bring delicious food and flawless service to all life’s moments.</p>
        </AnimatedSection>
        
        <AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {events.map((event) => (
                    <EventCard key={event.name} {...event} />
                ))}
            </div>
        </AnimatedSection>
        
        <AnimatedSection>
          <div className="text-center mt-16">
            <Link to="/events" className="inline-block bg-gold text-charcoal font-semibold py-3 px-8 rounded-full hover:bg-terracotta transition-colors duration-300">
              VIEW ALL EVENTS
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default EventsSection;