import React, { useState, useEffect } from 'react';

const useTypingEffect = (text: string, speed: number = 90) => {
  const [typedText, setTypedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Reset on text change if needed, but for now we mount once
    setTypedText('');
    setIsComplete(false);
  }, [text]);

  useEffect(() => {
    if (isComplete) return;

    if (typedText.length < text.length) {
      const timeoutId = setTimeout(() => {
        setTypedText(text.substring(0, typedText.length + 1));
      }, speed);
      return () => clearTimeout(timeoutId);
    } else {
      const finalTimeout = setTimeout(() => {
        setIsComplete(true);
      }, 500); // Pause with cursor before showing rest
      return () => clearTimeout(finalTimeout);
    }
  }, [typedText, text, speed, isComplete]);

  return { typedText, isComplete };
};


const HeroSection: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const fullText = "Bringing Flavor to Every Occasion";
  const { typedText, isComplete: isTypingComplete } = useTypingEffect(fullText, 45);

  // Parallax effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  const backgroundStyle = {
    backgroundImage: "url('https://i.ibb.co/3mVNH3Yv/1756219575011.jpg')",
    backgroundPositionY: `${scrollY * 0.4}px`,
  };

  return (
    <section id="hero" className="relative h-[70vh] md:h-screen flex items-center justify-center text-white bg-charcoal overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40" 
        style={backgroundStyle}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent"></div>
      <div className="relative z-10 text-center px-4">
        <h1 className="font-playfair text-4xl sm:text-5xl md:text-7xl font-bold text-glow-gold min-h-[1.2em] md:min-h-[1.5em]">
          {typedText}
          {!isTypingComplete && <span className="animate-blink inline-block w-1 h-10 md:h-16 bg-gold"></span>}
        </h1>
        <div className={isTypingComplete ? 'animate-fade-in-up' : 'opacity-0'}>
          <p className="font-inter mt-4 text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
            Catering made with love, passion, and style.
          </p>
          <button 
            onClick={scrollToContact}
            className="mt-8 px-6 py-3 sm:px-8 bg-gold text-charcoal font-semibold rounded-full shadow-lg hover:bg-terracotta transform hover:scale-105 transition-all duration-500 ease-out">
            Book Us Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;