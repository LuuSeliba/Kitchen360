
import React, { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';

const faqs = [
  {
    question: 'Do you cater for vegetarian/vegan diets?',
    answer: 'Absolutely! We offer a wide range of delicious and creative vegetarian and vegan options. We are happy to customize menus to accommodate any dietary restrictions, including gluten-free, dairy-free, and allergies.'
  },
  {
    question: 'How far in advance should I book?',
    answer: 'We recommend booking as early as possible to secure your date, especially for large events like weddings. For peak season (weekends and holidays), 6-12 months in advance is ideal. For smaller events, 1-2 months may be sufficient. Please contact us to check availability.'
  },
  {
    question: 'What areas do you cover?',
    answer: 'We are based in Bloemfontein and proudly serve the entire Free State province. We are also available to travel for events in surrounding areas. Travel fees may apply for locations outside of our standard service area.'
  },
  {
    question: 'Can you provide staff and rentals?',
    answer: 'Yes, we are a full-service caterer. We can provide professional servers, bartenders, and event managers. We can also coordinate rentals for tables, chairs, linens, tableware, and more to ensure you have everything you need.'
  }
];

interface AccordionItemProps {
  faq: { question: string, answer: string };
  isOpen: boolean;
  onClick: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ faq, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-300">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-4 px-2"
        aria-expanded={isOpen}
      >
        <h3 className="font-semibold text-base md:text-lg text-charcoal">{faq.question}</h3>
        <span className="text-2xl text-gold transform transition-transform duration-300">
          {isOpen ? '-' : '+'}
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}
      >
        <p className="p-2 pb-4 text-gray-600 leading-relaxed">
          {faq.answer}
        </p>
      </div>
    </div>
  );
};

const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-blush">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        </AnimatedSection>
        <AnimatedSection>
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                faq={faq}
                isOpen={openIndex === index}
                onClick={() => handleToggle(index)}
              />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FaqSection;
