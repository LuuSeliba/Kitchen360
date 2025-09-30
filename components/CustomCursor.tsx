
import React, { useState, useEffect } from 'react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const onMouseOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button, input, textarea, [role="button"]')) {
        setIsHovering(true);
      }
    };
    
    const onMouseOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button, input, textarea, [role="button"]')) {
        setIsHovering(false);
      }
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);


    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
    };
  }, []);
  
  return (
    <>
      <div 
        className={`hidden md:block fixed pointer-events-none z-[9999] rounded-full transition-all duration-150 ease-out mix-blend-difference ${isHovering ? 'bg-white' : 'border-2 border-white'}`}
        style={{ 
            left: `${position.x}px`, 
            top: `${position.y}px`, 
            width: isHovering ? '24px' : '40px',
            height: isHovering ? '24px' : '40px',
            transform: `translate(-50%, -50%)`,
        }}
      />
      <div 
        className="hidden md:block fixed pointer-events-none z-[9999] rounded-full bg-white mix-blend-difference"
        style={{ 
            left: `${position.x}px`, 
            top: `${position.y}px`, 
            width: '6px',
            height: '6px',
            transform: 'translate(-50%, -50%)'
        }}
      />
      <style>{`
        body, a, button, input, textarea, [role="button"] {
          cursor: none;
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
