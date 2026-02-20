import React, { useEffect, useState, useCallback } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for trailing effect
  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, .cursor-pointer, input, textarea')) {
        setIsHovering(true);
      }
    };
    const handleMouseLeave = () => setIsHovering(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Use event delegation for hover detection
    window.addEventListener('mouseover', handleMouseEnter);
    window.addEventListener('mouseout', handleMouseLeave);

    // Hide default cursor globally
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseEnter);
      window.removeEventListener('mouseout', handleMouseLeave);
      document.body.style.cursor = 'auto';
    };
  }, [handleMouseMove]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999] hidden md:block">
      {/* Outer Ring with Trailing Inertia */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-white/20 rounded-full mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isClicking ? 0.8 : isHovering ? 2.5 : 1,
          borderWidth: isHovering ? '1px' : '1px',
          borderColor: isHovering ? 'rgba(255, 90, 0, 0.5)' : 'rgba(255, 255, 255, 0.2)',
          backgroundColor: isHovering ? 'rgba(255, 90, 0, 0.05)' : 'rgba(255, 255, 255, 0)',
        }}
        transition={{ duration: 0.2 }}
      >
        {/* Internal accent blur during hover */}
        {isHovering && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-[#FF5A00]/10 blur-xl rounded-full"
          />
        )}
      </motion.div>

      {/* Inner Dot - Precise */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-[#FF5A00] rounded-full z-10"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 0.5 : 1,
          opacity: isHovering ? 0.5 : 1,
        }}
      />

      {/* Hover Label Mask (Optional for extra premium feel) */}
      <AnimatePresence>
        {isHovering && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            style={{
              x: mouseX,
              y: mouseY,
              translateX: '20px',
              translateY: '20px',
            }}
            className="fixed top-0 left-0 pointer-events-none"
          >
            <span className="font-mono text-[8px] text-[#FF5A00] uppercase tracking-[0.3em] font-bold bg-[#0B0B0B]/80 px-2 py-1 rounded backdrop-blur-sm border border-white/5">
              INTERACT
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CustomCursor;