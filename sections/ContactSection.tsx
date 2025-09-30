import React, { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';

const ContactSection: React.FC = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error', message: string }>({ type: 'idle', message: '' });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setIsSubmitting(true);
      setStatus({ type: 'idle', message: '' });

      const formData = new FormData(e.target as HTMLFormElement);

      try {
        const response = await fetch("https://formspree.io/f/xrbyqoqo", {
            method: "POST",
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        if (response.ok) {
            setStatus({ type: 'success', message: "Thanks for your message! We'll be in touch soon." });
            (e.target as HTMLFormElement).reset();
        } else {
            const result = await response.json();
            console.error("Form submission error:", result);
            setStatus({ type: 'error', message: result.errors ? result.errors.map((error: any) => error.message).join(', ') : result.error || "Something went wrong. Please try again." });
        }
      } catch (error) {
        console.error("Network error:", error);
        setStatus({ type: 'error', message: "Something went wrong. Please try again." });
      } finally {
        setIsSubmitting(false);
        setTimeout(() => setStatus({ type: 'idle', message: '' }), 5000);
      }
    };

  return (
    <section id="contact" className="py-16 md:py-24 bg-blush">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12">Get In Touch</h2>
        </AnimatedSection>
        <AnimatedSection>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            <form onSubmit={handleSubmit} className="space-y-6 bg-beige/60 p-6 md:p-8 rounded-lg shadow-lg">
              <input type="hidden" name="_subject" value="New Contact Form Submission from Kitchen360" />
              <div>
                <input required type="text" name="name" placeholder="Your Name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold transition-shadow" />
              </div>
              <div>
                <input required type="email" name="email" placeholder="Your Email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold transition-shadow" />
              </div>
              <div>
                <input required type="tel" name="phone" placeholder="Your Phone" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold transition-shadow" />
              </div>
              <div>
                <textarea required name="message" placeholder="Your Message" rows={5} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold transition-shadow"></textarea>
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full bg-charcoal text-white font-semibold py-3 rounded-lg hover:bg-gold hover:text-charcoal transition-colors duration-300 transform active:scale-95 disabled:bg-gray-500">
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
            <div className="space-y-6">
                <div className="bg-beige/60 p-6 rounded-lg shadow-md">
                    <h3 className="font-playfair text-xl md:text-2xl font-bold mb-3">Contact Details</h3>
                    <p className="text-gray-700"><strong>Email:</strong> luuseliba@gmail.com</p>
                    <p className="text-gray-700"><strong>Phone:</strong> 051 285 0627</p>
                    <p className="text-gray-700"><strong>Address:</strong> 2 Kwagga St, Quaggafontein, Bloemfontein, 9301</p>
                </div>
                <div className="bg-beige/60 p-6 rounded-lg shadow-md">
                    <h3 className="font-playfair text-xl md:text-2xl font-bold mb-3">Opening Hours</h3>
                    <p className="text-gray-700">Open 24 Hours, Monday - Sunday</p>
                </div>
                 <div className="w-full h-64 rounded-lg shadow-xl overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3590.798165691168!2d26.17387261502275!3d-29.1350179822915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e8fc5c721955555%3A0x80c136585108422!2s2%20Kwagga%20St%2C%20Quaggafontein%2C%20Bloemfontein%2C%209301%2C%20South%20Africa!5e0!3m2!1sen!2sus!4v1633116896944!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'grayscale(1) contrast(1.2) opacity(0.8)' }}
                    allowFullScreen={true}
                    loading="lazy"
                    title="Kitchen360 Location Map"
                  ></iframe>
                </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
      {status.type !== 'idle' && (
          <div className={`fixed bottom-5 right-5 z-[100] ${status.type === 'success' ? 'bg-charcoal' : 'bg-red-600'} text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in-up`}>
              {status.message}
          </div>
      )}
    </section>
  );
};

export default ContactSection;