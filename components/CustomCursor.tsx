"use client";

import { useState, useEffect } from "react";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState<Array<{ x: number; y: number; timestamp: number }>>([]);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let animationId: number;

    const handleMouseMove = (e: MouseEvent) => {
      const newPoint = { x: e.clientX, y: e.clientY, timestamp: Date.now() };
      
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      setTrail(prev => {
        const newTrail = [newPoint, ...prev].slice(0, 15); // Keep last 15 points
        return newTrail.filter(point => Date.now() - point.timestamp < 300); // Remove old points
      });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.tagName === 'INPUT') {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const animate = () => {
      // Remove old trail points
      setTrail(prev => prev.filter(point => Date.now() - point.timestamp < 300));
      animationId = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    animationId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      {/* Main cursor */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-[9999] transition-all duration-150 ease-out ${
          isHovering ? 'scale-150' : 'scale-100'
        }`}
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px) translate(-50%, -50%)`,
        }}
      >
        <div
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
            isHovering
              ? 'bg-gradient-to-r from-blue-400 to-amber-400 shadow-lg shadow-blue-400/50'
              : 'bg-gradient-to-r from-blue-500 to-amber-500 shadow-xl shadow-blue-500/70'
          }`}
        />
      </div>

      {/* Cursor trail */}
      <div className="fixed top-0 left-0 pointer-events-none z-[9998]">
        {trail.map((point, index) => {
          const opacity = (1 - index / trail.length) * 0.6;
          const scale = 1 - (index / trail.length) * 0.5;
          
          return (
            <div
              key={`${point.timestamp}-${index}`}
              className="absolute rounded-full transition-all duration-75 ease-out"
              style={{
                transform: `translate(${point.x}px, ${point.y}px) translate(-50%, -50%) scale(${scale})`,
                opacity: opacity,
              }}
            >
              <div 
                className={`w-2 h-2 rounded-full transition-all duration-100 ${
                  index % 2 === 0 
                    ? 'bg-gradient-to-r from-blue-400 to-blue-500' 
                    : 'bg-gradient-to-r from-amber-400 to-yellow-500'
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Large hover effect */}
      {isHovering && (
        <div
          className="fixed top-0 left-0 pointer-events-none z-[9997] pointer-events-none"
          style={{
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px) translate(-50%, -50%)`,
          }}
        >
          <div className="w-20 h-20 rounded-full border-4 border-gradient-to-r from-blue-400/30 to-amber-400/30 animate-pulse">
            <div className="w-full h-full rounded-full bg-gradient-to-r from-blue-400/10 to-amber-400/10 animate-spin" style={{ animationDuration: '3s' }} />
          </div>
        </div>
      )}
    </>
  );
}
