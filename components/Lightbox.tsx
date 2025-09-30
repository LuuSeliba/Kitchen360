import React, { useEffect } from 'react';

interface LightboxProps {
  src: string;
  alt: string;
  caption: string;
  onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ src, alt, caption, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 bg-charcoal/90 z-[100] flex items-center justify-center animate-page-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
    >
      <div 
        className="relative max-w-4xl max-h-[90vh] w-full p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={src} alt={alt} className="w-full h-auto object-contain max-h-[85vh] rounded-lg shadow-2xl" />
        {caption && (
          <div className="text-center text-white mt-2 font-inter bg-black/50 p-2 rounded-b-lg">
            {caption}
          </div>
        )}
      </div>
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-white text-4xl hover:text-gold transition-colors"
        aria-label="Close image viewer"
      >
        &times;
      </button>
    </div>
  );
};

export default Lightbox;