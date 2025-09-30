
import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { Link } from 'react-router-dom';

const SpecialOfferSection: React.FC = () => {
  return (
    <section id="special-offer" className="py-16 md:py-24 bg-sand">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center bg-white rounded-lg shadow-xl overflow-hidden p-8">
            <div className="overflow-hidden rounded-lg">
              <img src="https://i.ibb.co/LXqprvY1/1756219701349.jpg" alt="Seasonal Dessert Platter" className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"/>
            </div>
            <div className="text-center md:text-left">
              <span className="inline-block bg-terracotta text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                Limited Time
              </span>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold mb-4">Autumn Harvest Menu</h2>
              <p className="font-inter text-gray-600 mb-6 leading-relaxed">
                Experience the rich flavors of the season with our exclusive Autumn Harvest menu. Featuring locally-sourced pumpkin, crisp apples, and warm spices, this menu is perfect for your fall gatherings. Available for a limited time only.
              </p>
              <Link to="/contact" className="inline-block bg-gold text-charcoal font-semibold py-3 px-8 rounded-full hover:bg-charcoal hover:text-white transition-colors duration-300">
                Inquire Now
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default SpecialOfferSection;
