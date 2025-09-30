
import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-24">
      <section className="py-16 md:py-20 bg-blush">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4">Our Culinary Journey</h1>
            <p className="text-center max-w-3xl mx-auto text-gray-600">Discover the passion and dedication behind every dish we create.</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-beige">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <AnimatedSection>
              <img src="https://i.ibb.co/W46xR9xj/chef-hlale.jpg" alt="Chef Hlale in the kitchen" className="rounded-lg shadow-xl" />
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">Our Philosophy, Embodied by Chef Hlale</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                At Kitchen360, we believe that food is more than just sustenance; it's an experience. Our philosophy is rooted in three core principles, all championed by our Head Chef, Hlale: sourcing the finest local ingredients, crafting innovative and memorable menus, and providing service that is both personal and professional. We strive to create a seamless and beautiful experience that reflects your unique style and vision.
              </p>
              <p className="text-gray-700 leading-relaxed">
                From intimate dinners to grand celebrations, Chef Hlale and her team work tirelessly to ensure every detail is perfect. We don't just cater events; we help create lasting memories.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-blush">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-center mb-12">Meet the Team</h2>
          </AnimatedSection>
          <div className="flex justify-center">
            <AnimatedSection>
                <div className="text-center group">
                  <div className="relative inline-block">
                    <img src="https://i.ibb.co/W46xR9xj/chef-hlale.jpg" alt="Chef Hlale" className="w-36 h-36 sm:w-48 sm:h-48 rounded-full mx-auto shadow-lg object-cover transform group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <h3 className="font-playfair text-xl md:text-2xl font-bold mt-4">Chef Hlale</h3>
                  <p className="text-gold font-semibold">Head Chef & Founder</p>
                </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;