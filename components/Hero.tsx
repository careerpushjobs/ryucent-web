import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const CHARS = "RYUCENT".split("");

const ShiftingChar: React.FC<{ char: string; index: number; isLoaded: boolean }> = ({ char, index, isLoaded }) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (!isLoaded) return;

    // Trigger an initial shift immediately so the user sees action on load
    const initialDelay = setTimeout(() => {
      setOffset(Math.floor(Math.random() * 5 + 1) * -20);
    }, 500 + (index * 100));

    const interval = setInterval(() => {
      setOffset(Math.floor(Math.random() * 6) * -20);
    }, 6000 + Math.random() * 4000);

    return () => {
      clearTimeout(initialDelay);
      clearInterval(interval);
    };
  }, [isLoaded, index]);

  return (
    <div className="relative inline-block overflow-hidden h-[20vw] pointer-events-none">
      <motion.div
        animate={{ y: `${offset}vw` }}
        transition={{
          duration: 2.5,
          ease: [0.6, 0.05, 0.01, 0.9],
        }}
        className="flex flex-col"
      >
        {[...Array(8)].map((_, i) => (
          <span
            key={i}
            className="block text-[22vw] leading-[0.91] font-anton text-white h-[20vw] uppercase select-none tracking-tighter"
          >
            {char}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const Hero: React.FC<{ isLoaded: boolean }> = ({ isLoaded }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-[#0B0B0B] flex flex-col items-center justify-center overflow-hidden"
    >
      <motion.div style={{ y, opacity }} className="relative z-10 w-full flex flex-col items-center px-4">
        <motion.div
          initial={{ scale: 0.98, opacity: 0 }}
          animate={isLoaded ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="flex justify-center items-center w-full"
        >
          {CHARS.map((char, i) => (
            <ShiftingChar key={i} char={char} index={i} isLoaded={isLoaded} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={isLoaded ? { opacity: 1, width: "50vw" } : {}}
          transition={{ delay: 0.8, duration: 1 }}
          className="h-[1px] bg-white/10 mt-[-1vw]"
        />

        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 1 }}
          className="font-anton text-[#FF5A00] text-3xl md:text-8xl tracking-[1rem] md:tracking-[2.5vw] pl-[1rem] md:pl-[2.5vw] mt-4 uppercase"
        >
          TECHNOLOGIES
        </motion.h3>
      </motion.div>
    </section>
  );
};

export default Hero;