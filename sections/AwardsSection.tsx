
import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { Link } from 'react-router-dom';
import { allAwards, Award } from '../data/awardsData';

const awardsToShow = allAwards.slice(0, 3);

const AwardCard: React.FC<{ award: Award }> = ({ award }) => {
    const Icon = award.icon;
    return (
        <div className="flex flex-col items-center text-center p-4 group">
            <div className="flex items-center justify-center w-20 h-20 md:w-32 md:h-32 bg-white rounded-full mx-auto mb-4 md:mb-6 shadow-md group-hover:shadow-lg group-hover:shadow-gold/20 transition-all duration-300 transform group-hover:-translate-y-1">
                <Icon className="w-10 h-10 md:w-16 md:h-16 text-gold transition-transform duration-300 group-hover:scale-105" />
            </div>
            <h3 className="font-playfair text-sm md:text-xl font-bold text-charcoal">{award.title}</h3>
            <p className="text-xs md:text-sm text-gray-500 mt-1">{award.issuer}</p>
        </div>
    );
};

const AwardsSection: React.FC = () => {
  return (
    <section id="awards" className="py-16 md:py-24 bg-blush">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold">Awards & Recognition</h2>
            <div className="w-24 h-1 bg-gold mx-auto mt-4"></div>
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="grid grid-cols-3 gap-2 md:grid-cols-3 md:gap-8">
            {awardsToShow.map((award) => (
              <AwardCard key={award.id} award={award} />
            ))}
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="text-center mt-16">
            <Link to="/awards" className="inline-block bg-charcoal text-white font-semibold py-3 px-8 rounded-full hover:bg-gold hover:text-charcoal transition-colors duration-300">
              See All Awards
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AwardsSection;