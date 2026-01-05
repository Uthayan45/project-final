// src/components/auth/ParallaxBackground.jsx
import React, { useEffect } from 'react';
import '../styles/parallax.css';

const ParallaxBackground = () => {
  useEffect(() => {
    // Parallax scroll effect
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.parallax-layer');
      
      parallaxElements.forEach((element, index) => {
        const speed = 0.1 + (index * 0.1); // Different speeds for each layer
        const yPos = -(scrolled * speed);
        element.style.transform = `translate3d(0, ${yPos}px, 0)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="parallax-container">
      {/* Parallax Layers */}
      <div className="parallax-layer layer-1" data-speed="0.1"></div>
      <div className="parallax-layer layer-2" data-speed="0.2"></div>
      <div className="parallax-layer layer-3" data-speed="0.3"></div>
      <div className="parallax-layer layer-4" data-speed="0.4"></div>
      
      {/* Floating Elements */}
      <div className="floating-element floating-ambulance">
        <div className="floating-icon">🚑</div>
      </div>
      
      <div className="floating-element floating-hospital">
        <div className="floating-icon">🏥</div>
      </div>
      
      <div className="floating-element floating-cross">
        <div className="floating-icon">➕</div>
      </div>
      
      <div className="floating-element floating-heart">
        <div className="floating-icon">❤️</div>
      </div>
      
      <div className="floating-element floating-plus">
        <div className="floating-icon">➕</div>
      </div>
      
      {/* Emergency Lights */}
      <div className="emergency-lights">
        <div className="light light-1"></div>
        <div className="light light-2"></div>
        <div className="light light-3"></div>
      </div>
      
      {/* Road Lines */}
      <div className="road-lines"></div>
      
      {/* Stars */}
      <div className="stars"></div>
      
      {/* Pulsing Glow */}
      <div className="pulse-glow"></div>
      
      {/* Animated Dots */}
      <div className="animated-dots">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i}
            className="dot"
            style={{
              position: 'absolute',
              width: '4px',
              height: '4px',
              background: 'rgba(255, 255, 255, 0.5)',
              borderRadius: '50%',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `floatDot ${3 + Math.random() * 7}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 5}s`
            }}
          ></div>
        ))}
      </div>
      
      {/* Add CSS for animated dots */}
      <style>{`
        @keyframes floatDot {
          0%, 100% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-20px) translateX(10px) scale(1.2);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-10px) translateX(20px) scale(1);
            opacity: 0.3;
          }
          75% {
            transform: translateY(-30px) translateX(-10px) scale(1.3);
            opacity: 0.8;
          }
        }
      `}</style>
    </div>
  );
};

export default ParallaxBackground;