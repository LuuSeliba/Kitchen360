
import React from 'react';
import { Link } from 'react-router-dom';
import AnimatedSection from './AnimatedSection';

interface CtaBannerProps {
    title?: string;
    buttonText?: string;
    linkTo?: string;
}

const CtaBanner: React.FC<CtaBannerProps> = ({
    title = "Ready to Plan Your Perfect Event?",
    buttonText = "Book Us Now",
    linkTo = "/contact"
}) => {
    
    const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (linkTo === "#contact") {
            e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    const isInternalLink = linkTo.startsWith('/') || linkTo.startsWith('#');

    const ButtonComponent = isInternalLink ? (
        <Link 
          to={linkTo.startsWith('#') ? '' : linkTo} 
          onClick={linkTo === '#contact' ? scrollToContact : undefined}
          className="inline-block mt-6 bg-gold text-charcoal font-semibold py-3 px-8 rounded-full hover:bg-terracotta transition-colors duration-300 transform hover:scale-105"
        >
          {buttonText}
        </Link>
    ) : (
        <a 
          href={linkTo} 
          className="inline-block mt-6 bg-gold text-charcoal font-semibold py-3 px-8 rounded-full hover:bg-terracotta transition-colors duration-300 transform hover:scale-105"
        >
          {buttonText}
        </a>
    );

  return (
    <section className="relative py-20 md:py-24 bg-charcoal text-white">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20" 
        style={{ backgroundImage: "url('https://i.ibb.co/yBKVZSfb/1756219692149.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-charcoal/70"></div>
      <div className="relative z-10 container mx-auto px-6 text-center">
        <AnimatedSection>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-glow-gold">{title}</h2>
          { linkTo === '#contact' ? 
            <a href="#contact" onClick={scrollToContact} className="inline-block mt-6 bg-gold text-charcoal font-semibold py-3 px-8 rounded-full hover:bg-terracotta transition-colors duration-300 transform hover:scale-105">{buttonText}</a> :
            ButtonComponent
          }
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CtaBanner;
