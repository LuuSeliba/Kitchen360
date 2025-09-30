
import React, { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';

const ContactPage: React.FC = () => {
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
            setStatus({ type: 'success', message: "Thanks for your inquiry! We'll be in touch soon." });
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
    <div className="pt-24 bg-charcoal">
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 text-beige">Contact Us</h1>
            <p className="text-center max-w-3xl mx-auto text-gray-400">We'd love to hear about your event. Please fill out the form below or reach out to us directly.</p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12 mt-12 md:mt-16">
            <div className="md:col-span-2">
                <AnimatedSection>
                    <form onSubmit={handleSubmit} className="bg-black/20 p-6 md:p-8 rounded-lg shadow-lg space-y-6">
                        <input type="hidden" name="_subject" value="New Event Inquiry from Kitchen360 Website" />
                        <div className="grid sm:grid-cols-2 gap-6">
                            <input required type="text" name="first_name" placeholder="First Name" className="w-full bg-gray-700 text-beige px-4 py-3 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold transition-shadow placeholder-gray-400" />
                            <input required type="text" name="last_name" placeholder="Last Name" className="w-full bg-gray-700 text-beige px-4 py-3 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold transition-shadow placeholder-gray-400" />
                        </div>
                        <input required type="email" name="email" placeholder="Email Address" className="w-full bg-gray-700 text-beige px-4 py-3 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold transition-shadow placeholder-gray-400" />
                        <input required type="tel" name="phone" placeholder="Phone Number" className="w-full bg-gray-700 text-beige px-4 py-3 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold transition-shadow placeholder-gray-400" />
                        <input type="text" name="event_type" placeholder="Event Type (e.g., Wedding, Corporate)" className="w-full bg-gray-700 text-beige px-4 py-3 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold transition-shadow placeholder-gray-400" />
                        <textarea required name="message" placeholder="Tell us about your event..." rows={6} className="w-full bg-gray-700 text-beige px-4 py-3 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold transition-shadow placeholder-gray-400"></textarea>
                        <button type="submit" disabled={isSubmitting} className="w-full bg-gold text-charcoal font-semibold py-3 rounded-lg hover:bg-terracotta transition-colors duration-300 transform active:scale-95 disabled:bg-gray-500">
                            {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
                        </button>
                    </form>
                </AnimatedSection>
            </div>
            
            <div className="space-y-8">
                <AnimatedSection>
                    <div className="bg-black/20 p-6 rounded-lg shadow-lg">
                        <h3 className="font-playfair text-xl md:text-2xl font-bold mb-3 text-beige">Our Office</h3>
                        <p className="text-gray-300">2 Kwagga St,<br/>Quaggafontein, Bloemfontein, 9301</p>
                    </div>
                </AnimatedSection>
                <AnimatedSection>
                    <div className="bg-black/20 p-6 rounded-lg shadow-lg">
                        <h3 className="font-playfair text-xl md:text-2xl font-bold mb-3 text-beige">Contact Details</h3>
                        <p className="text-gray-300"><strong>Phone:</strong> 051 285 0627</p>
                        <p className="text-gray-300"><strong>Email:</strong> luuseliba@gmail.com</p>
                    </div>
                </AnimatedSection>
                <AnimatedSection>
                    <div className="bg-black/20 p-6 rounded-lg shadow-lg">
                        <h3 className="font-playfair text-xl md:text-2xl font-bold mb-3 text-beige">Opening Hours</h3>
                        <p className="text-gray-300">Open 24 Hours</p>
                        <p className="text-gray-300">Monday - Sunday</p>
                    </div>
                </AnimatedSection>
            </div>
          </div>
          
           <AnimatedSection>
              <div className="mt-16 w-full h-80 md:h-96 rounded-lg shadow-xl overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3590.798165691168!2d26.17387261502275!3d-29.1350179822915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e8fc5c721955555%3A0x80c136585108422!2s2%20Kwagga%20St%2C%20Quaggafontein%2C%20Bloemfontein%2C%209301%2C%20South%20Africa!5e0!3m2!1sen!2sus!4v1633116896944!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'grayscale(1) contrast(1.2) opacity(0.8) invert(1)' }}
                    allowFullScreen={true}
                    loading="lazy"
                    title="Kitchen360 Location Map"
                  ></iframe>
              </div>
           </AnimatedSection>
        </div>
      </section>
      {status.type !== 'idle' && (
          <div className={`fixed bottom-5 right-5 z-[100] ${status.type === 'success' ? 'bg-charcoal' : 'bg-red-600'} text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in-up`}>
              {status.message}
          </div>
      )}
    </div>
  );
};

export default ContactPage;
