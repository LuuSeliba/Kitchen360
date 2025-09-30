
import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { allAwards, Award } from '../data/awardsData';
import { Link } from 'react-router-dom';

const AwardCard: React.FC<{ award: Award }> = ({ award }) => {
    const Icon = award.icon;
    return (
        <div className="flex flex-col items-center text-center p-2 group">
            <div className="flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 bg-white rounded-full mx-auto mb-4 shadow-lg group-hover:shadow-xl group-hover:shadow-gold/30 transition-all duration-300 transform group-hover:-translate-y-1">
                <Icon className="w-12 h-12 sm:w-16 sm:h-16 text-gold transition-transform duration-300 group-hover:scale-105" />
            </div>
            <h3 className="font-playfair text-sm sm:text-lg font-bold text-beige mt-2">{award.title}</h3>
            <p className="text-xs font-semibold text-gray-400 mt-1">{award.issuer}</p>
        </div>
    );
};

const AwardsPage: React.FC = () => {
  const awardsToDisplay = allAwards.slice(0, 3);
  return (
    <div className="pt-24 bg-charcoal">
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 text-beige">Awards & Recognition</h1>
            <p className="text-center max-w-3xl mx-auto text-gray-400 font-inter">We are honored to be recognized for our dedication to culinary excellence and outstanding service.</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-3 gap-2 sm:gap-8">
                {awardsToDisplay.map((award, index) => (
                <AnimatedSection key={`${award.id}-${index}`}>
                    <AwardCard award={award} />
                </AnimatedSection>
                ))}
            </div>
        </div>
      </section>

      <section className="relative py-24 bg-charcoal text-white">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{backgroundImage: "url('https://i.ibb.co/yBKVZSfb/1756219692149.jpg')"}}></div>
        <div className="relative z-10 container mx-auto px-6 text-center">
            <AnimatedSection>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold">Let Us Bring Our Award-Winning Service to Your Next Event</h2>
                <Link to="/contact" className="mt-6 inline-block bg-gold text-charcoal font-semibold py-3 px-8 rounded-full hover:bg-terracotta transition-colors duration-300">
                    Get in Touch
                </Link>
            </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default AwardsPage;