import React from 'react';
import { motion } from 'framer-motion';

const MovingGradient: React.FC = () => {
    return (
        <section className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden flex flex-col items-center justify-center text-center px-4">
            {/* Animated Gradient Background */}
            <motion.div
                className="absolute inset-0 z-0 opacity-[0.9]"
                animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                    duration: 15,
                    ease: "linear",
                    repeat: Infinity,
                }}
                style={{
                    background: 'linear-gradient(270deg, #FF5A00 0%, #111111 25%, #444444 50%, #ffffff 75%, #FF5A00 100%)',
                    backgroundSize: '400% 400%',
                }}
            />
            {/* Heavy blend to darken the aesthetic somewhat preserving Ryucent vibe */}
            <div className="absolute inset-0 z-0 bg-black/40 pointer-events-none" />

            {/* Noise filter */}
            <div className="absolute inset-0 z-10 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none mix-blend-overlay" />

            {/* Content */}
            <div className="relative z-20 flex flex-col items-center">
                <motion.h2
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="font-anton text-6xl md:text-[8vw] text-white uppercase tracking-tighter leading-none mb-4 mix-blend-overlay drop-shadow-2xl"
                >
                    ENGINEERING
                    <br />
                    INNOVATION
                </motion.h2>
                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="font-mono text-white/90 uppercase tracking-[0.2em] md:text-xl font-bold bg-black/20 px-4 py-2 rounded-full"
                >
                    Intelligence at the Core
                </motion.p>
            </div>
        </section>
    );
};

export default MovingGradient;
