import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const Products: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="relative min-h-screen bg-[#0B0B0B] flex flex-col items-center justify-center overflow-hidden">
            {/* Animated Mesh Gradient Background */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#FF5A00] rounded-full blur-[150px] opacity-20"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        rotate: [90, 0, 90],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-[#444] rounded-full blur-[180px] opacity-20"
                />
            </div>

            {/* Grainy Texture */}
            <div className="absolute inset-0 z-10 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none mix-blend-overlay" />

            {/* Content */}
            <div className="relative z-20 text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                >
                    <span className="font-mono text-[#FF5A00] text-xs md:text-sm uppercase tracking-[0.5em] mb-6 block">
                        Ryucent Labs / Project Pipeline
                    </span>

                    <h1 className="font-anton text-7xl md:text-[15vw] text-white uppercase leading-none tracking-tighter mb-8 select-none">
                        Coming <br className="md:hidden" /> Soon
                    </h1>

                    <div className="max-w-xl mx-auto">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ delay: 0.5, duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
                            className="h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"
                        />

                        <p className="text-gray-500 font-mono text-sm md:text-lg uppercase tracking-widest leading-relaxed">
                            We are engineering a generation of <br className="hidden md:block" />
                            standalone industrial software tools.
                        </p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5, duration: 1 }}
                            className="mt-12 inline-flex items-center space-x-4 border border-white/5 bg-white/5 py-4 px-8 rounded-full backdrop-blur-md"
                        >
                            <div className="w-2 h-2 bg-[#FF5A00] rounded-full animate-pulse" />
                            <span className="font-mono text-[10px] text-white/60 uppercase tracking-widest">
                                Active Development in Progress
                            </span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center">
                <div className="w-[1px] h-12 bg-gradient-to-b from-white/20 to-transparent" />
                <span className="font-mono text-[8px] text-gray-600 uppercase tracking-[0.4em] mt-4">
                    Q3 / Q4 2026 RELEASE
                </span>
            </div>
        </div>
    );
};

export default Products;
