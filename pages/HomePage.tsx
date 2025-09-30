
import React from 'react';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import GallerySection from '../sections/GallerySection';
import EventsSection from '../sections/EventsSection';
import ReviewsSection from '../sections/ReviewsSection';
import ContactSection from '../sections/ContactSection';
import AwardsSection from '../sections/AwardsSection';
import FaqSection from '../sections/FaqSection';
import CtaBanner from '../components/CtaBanner';

const HomePage: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <GallerySection />
      <EventsSection />
      <AwardsSection />
      <ReviewsSection />
      <CtaBanner linkTo="#contact" />
      <FaqSection />
      <ContactSection />
    </div>
  );
};

export default HomePage;