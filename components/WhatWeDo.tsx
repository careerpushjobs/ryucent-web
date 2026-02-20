import React, { useRef, useState, useLayoutEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const items = [
    { title: "AI/ML Engineering", desc: "Predictive intelligence and decision making.", id: "01" },
    { title: "Industrial Vision Systems", desc: "Computer vision pipelines for industrial inspection.", id: "02" },
    { title: "IoT & Edge Intelligence", desc: "Real-time edge processing for sensor networks.", id: "03" },
    { title: "Custom Automation Software", desc: "Streamlining complex operational workflows.", id: "04" },
    { title: "Web & App Development", desc: "Customized application and website design + development.", id: "05" },
    { title: "Bespoke Engineering Solutions", desc: "Hardware + software for hard problems.", id: "06" },
];

const WhatWeDo: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [scrollDistance, setScrollDistance] = useState(0);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"]
    });

    useLayoutEffect(() => {
        const updateRange = () => {
            if (!trackRef.current) return;

            const trackWidth = trackRef.current.scrollWidth;
            const viewWidth = window.innerWidth;

            // Calculate the exact distance to slide the tray to show all cards
            // without overshooting into empty space.
            const distance = trackWidth - viewWidth + 80; // 80px buffer for the trail padding
            setScrollDistance(Math.max(0, distance));
        };

        // Delay slightly to ensure fonts/layout are stable
        const timer = setTimeout(updateRange, 50);

        window.addEventListener('resize', updateRange);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('resize', updateRange);
        };
    }, []);

    // Important: Both start and end must be of the same unit type (numbers for pixels)
    // to avoid Framer Motion animation failure.
    const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

    return (
        <section ref={sectionRef} className="relative h-[400vh] bg-[#0B0B0B]">
            <div className="sticky top-0 h-[100dvh] w-full flex flex-col justify-center overflow-hidden">
                <div className="px-6 md:px-12 lg:px-24 mb-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="font-anton text-5xl md:text-7xl tracking-tight text-white uppercase mb-2">
                            WHAT WE DO
                        </h2>
                        <div className="w-24 h-1 bg-[#FF5A00] shadow-[0_0_15px_rgba(255,90,0,0.5)]" />
                    </motion.div>
                </div>

                <div className="relative">
                    <motion.div
                        ref={trackRef}
                        style={{ x }}
                        className="flex flex-nowrap gap-6 md:gap-10 px-6 md:px-12 lg:px-24 w-fit"
                    >
                        {items.map((item, i) => (
                            <div
                                key={i}
                                className="group relative min-w-[300px] md:min-w-[450px] aspect-[4/5] md:aspect-[16/10] bg-white/[0.03] border border-white/10 p-8 md:p-12 flex flex-col justify-between overflow-hidden transition-colors hover:bg-white/[0.06]"
                            >
                                {/* Technical Decor */}
                                <div className="absolute top-0 right-0 p-4 opacity-20">
                                    <span className="font-mono text-[60px] md:text-[80px] leading-none font-bold text-white selection:bg-transparent">
                                        {item.id}
                                    </span>
                                </div>
                                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FF5A00] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                                <div className="relative z-10">
                                    <h3 className="font-anton text-3xl md:text-4xl text-white mb-6 uppercase tracking-tighter leading-tight">
                                        {item.title}
                                    </h3>
                                    <p className="font-mono text-xs md:text-sm text-gray-400 uppercase tracking-widest leading-relaxed max-w-[280px]">
                                        {item.desc}
                                    </p>
                                </div>

                                <div className="relative z-10 flex items-center gap-4">
                                    <div className="w-8 h-[1px] bg-[#FF5A00]" />
                                    <span className="font-mono text-[10px] text-[#FF5A00] uppercase tracking-[0.3em]">
                                        Initialize_Pipeline
                                    </span>
                                </div>

                                {/* Corners */}
                                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20" />
                                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20" />
                                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/20" />
                                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20" />
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default WhatWeDo;
