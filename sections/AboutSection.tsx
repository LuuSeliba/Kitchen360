import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { Link } from 'react-router-dom';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-blush">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="overflow-hidden rounded-lg shadow-2xl">
              <img src="https://i.ibb.co/W46xR9xj/chef-hlale.jpg" alt="Chef Hlale of Kitchen360" className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"/>
            </div>
            <div>
              <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold mb-6">Meet Chef Hlale</h2>
              <p className="font-inter text-gray-600 mb-6 leading-relaxed">
                At the heart of Kitchen360 is Chef Hlale, whose culinary journey is driven by a deep passion for flavour and artistry. With years of experience in fine dining, Chef Hlale brings a unique blend of traditional techniques and modern innovation to every dish, transforming simple ingredients into extraordinary culinary experiences.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <span className="text-gold mr-3 text-xl">✓</span>
                  <h3 className="font-semibold text-base md:text-lg">Fresh, Locally-Sourced Ingredients</h3>
                </div>
                <div className="flex items-center">
                  <span className="text-gold mr-3 text-xl">✓</span>
                  <h3 className="font-semibold text-base md:text-lg">Elegant &amp; Bespoke Setups</h3>
                </div>
                <div className="flex items-center">
                  <span className="text-gold mr-3 text-xl">✓</span>
                  <h3 className="font-semibold text-base md:text-lg">Warm, Professional Service</h3>
                </div>
              </div>
              <Link to="/about" className="inline-block mt-8 bg-charcoal text-white font-semibold py-3 px-8 rounded-full hover:bg-gold hover:text-charcoal transition-colors duration-300">
                Learn More About Us
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AboutSection;