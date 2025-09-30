
import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { Link } from 'react-router-dom';

const teamMembers = [
  { name: 'Chef Hlale', role: 'Head Chef & Founder', img: 'https://i.ibb.co/W46xR9xj/chef-hlale.jpg' },
  { name: 'Jane Smith', role: 'Event Coordinator', img: 'https://picsum.photos/400/400?random=31' },
  { name: 'Sam Wilson', role: 'Sous Chef', img: 'https://picsum.photos/400/400?random=32' },
  { name: 'Emily White', role: 'Pastry Chef', img: 'https://picsum.photos/400/400?random=34' },
];

const TeamSection: React.FC = () => {
  return (
    <section id="team" className="py-16 md:py-24 bg-beige">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4">Meet Our Culinary Artists</h2>
          <p className="text-center max-w-2xl mx-auto text-gray-600 mb-12">The passionate individuals behind every memorable dish.</p>
        </AnimatedSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <AnimatedSection key={index}>
              <div className="text-center group">
                <div className="relative inline-block">
                  <img src={member.img} alt={member.name} className="w-40 h-40 rounded-full mx-auto shadow-lg object-cover transform group-hover:scale-105 transition-transform duration-300" />
                </div>
                <h3 className="font-playfair text-xl md:text-2xl font-bold mt-4">{member.name}</h3>
                <p className="text-gold font-semibold">{member.role}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
         <AnimatedSection>
            <div className="text-center mt-16">
                <Link to="/about" className="inline-block bg-charcoal text-white font-semibold py-3 px-8 rounded-full hover:bg-gold hover:text-charcoal transition-colors duration-300">
                    Learn More About Us
                </Link>
            </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default TeamSection;
