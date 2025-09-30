
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SocialIcon: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transform hover:scale-110 transition-all duration-300">
    {children}
  </a>
);

const Footer: React.FC = () => {
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNewsletterStatus('submitting');
    setNewsletterMessage('');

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
            setNewsletterStatus('success');
            setNewsletterMessage("Thank you for subscribing!");
            (e.target as HTMLFormElement).reset();
            setTimeout(() => { setNewsletterStatus('idle'); setNewsletterMessage(''); }, 5000);
        } else {
            const result = await response.json();
            console.error("Form submission error:", result);
            setNewsletterStatus('error');
            setNewsletterMessage(result.errors ? result.errors.map((error: any) => error.message).join(', ') : "Something went wrong.");
        }
    } catch (error) {
        console.error("Network error:", error);
        setNewsletterStatus('error');
        setNewsletterMessage("Could not subscribe. Please try again.");
    }
  };

  return (
    <footer className="bg-charcoal text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <h3 className="text-xl font-playfair font-bold mb-4">Kitchen360</h3>
            <p className="text-gray-400 font-inter text-sm">Catering made with love, passion, and style for your unforgettable moments.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold font-inter uppercase tracking-wider mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link to="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
              <li><Link to="/events" className="hover:text-gold transition-colors">Events</Link></li>
              <li><Link to="/awards" className="hover:text-gold transition-colors">Awards</Link></li>
              <li><Link to="/reviews" className="hover:text-gold transition-colors">Reviews</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold font-inter uppercase tracking-wider mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="mailto:luuseliba@gmail.com" className="hover:text-gold">luuseliba@gmail.com</a></li>
              <li><a href="tel:0512850627" className="hover:text-gold">051 285 0627</a></li>
              <li>2 Kwagga St, Bloemfontein</li>
            </ul>
             <div className="flex space-x-4 mt-6">
              <SocialIcon href="#">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </SocialIcon>
              <SocialIcon href="#">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.316 1.363.364 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.316-2.427.364-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.316-1.363-.364-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.316 2.427-.364C9.79 2.013 10.144 2 12.315 2zM12 8.118c-2.146 0-3.882 1.736-3.882 3.882s1.736 3.882 3.882 3.882 3.882-1.736 3.882-3.882S14.146 8.118 12 8.118zM12 14.162c-1.205 0-2.182-.977-2.182-2.182s.977-2.182 2.182-2.182 2.182.977 2.182 2.182-.977 2.182-2.182 2.182zM16.802 6.118a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z" clipRule="evenodd" /></svg>
              </SocialIcon>
              <SocialIcon href="#">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.586-1.457l-6.354 1.654zm6.838-9.971c-.024-.001-.522-.264-.549-.289-.027-.025-.522-.263-.728-.538-.205-.275-.41-.551-.565-.826-.155-.275-.31-.55-.31-.825s.155-.55.281-.726c.126-.175.281-.35.436-.499.155-.15.331-.225.486-.275.155-.05.33-.05.485-.05s.436.025.613.25c.178.225.549.75.549.75s.178.2.178.35c0 .15-.05.325-.101.375-.05.05-.176.2-.329.35s-.278.175-.405.25c-.127.075-.254.15-.354.25s-.151.175-.101.3c.05.125.226.425.451.65.225.225.526.4.827.525.301.125.526.15.701.125s.426-.125.551-.25c.126-.125.226-.275.301-.4.075-.125.126-.25.201-.25s.276-.025.426.025c.15.05.949.45 1.124.525.175.075.301.125.351.175s.126.175.026.35c-.1.175-.601.7-1.027.925-.426.225-.827.275-1.152.2-3.351-.35-5.653-2.125-5.653-2.125z"/></svg>
              </SocialIcon>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold font-inter uppercase tracking-wider mb-4">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">Stay up to date with our latest news and offers.</p>
            <form onSubmit={handleNewsletterSubmit}>
                <input type="hidden" name="_subject" value="New Newsletter Subscription from Kitchen360" />
                <div className="flex">
                    <input type="email" name="email" placeholder="Your Email" required className="w-full bg-gray-700 text-white px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-gold" />
                    <button type="submit" disabled={newsletterStatus === 'submitting'} className="bg-gold text-charcoal px-4 py-2 rounded-r-md font-semibold hover:bg-terracotta transition-colors disabled:bg-gray-500">
                        {newsletterStatus === 'submitting' ? '...' : 'Go'}
                    </button>
                </div>
                {newsletterMessage && (
                  <p className={`text-sm mt-2 ${newsletterStatus === 'error' ? 'text-red-400' : 'text-green-400'}`}>
                    {newsletterMessage}
                  </p>
                )}
            </form>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Kitchen360. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
