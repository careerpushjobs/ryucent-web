import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const topics = [
    { title: "Edge AI optimization", desc: "Pushing inference to the extreme edge for real-time industrial response." },
    { title: "Industrial downtime intelligence", desc: "Predictive failure models that anticipate maintenance before failure occurs." },
    { title: "Autonomous inspection systems", desc: "Vision-guided robotics for high-precision quality control in harsh environments." },
    { title: "Generative AI workflows", desc: "Custom LLM pipelines for automated technical documentation and CAD assistance." }
];

const InnovationTopic: React.FC<{ topic: typeof topics[0], index: number }> = ({ topic, index }) => {
    const cardRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.3, 1, 1, 0.3]);
    const scale = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.95, 1, 1, 0.95]);
    const x = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [-20, 0, 0, 20]);

    return (
        <motion.div
            ref={cardRef}
            style={{ opacity, scale, x }}
            className="group relative bg-white/[0.02] border border-white/5 p-8 md:p-16 mb-6 last:mb-0 overflow-hidden transition-colors hover:bg-white/[0.04] hover:border-[#FF5A00]/30"
        >
            <div className="absolute top-0 left-0 w-1 h-full bg-[#FF5A00] scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />

            <div className="flex flex-col md:flex-row md:items-center gap-8 relative z-10">
                <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-none border border-white/10 flex items-center justify-center font-mono text-[#FF5A00] group-hover:border-[#FF5A00] group-hover:shadow-[0_0_15px_rgba(255,90,0,0.3)] transition-all">
                        {String(index + 1).padStart(2, '0')}
                    </div>
                </div>

                <div>
                    <h3 className="font-anton text-3xl md:text-4xl text-white uppercase tracking-tighter mb-4 group-hover:text-[#FF5A00] transition-colors">
                        {topic.title}
                    </h3>
                    <p className="font-mono text-xs md:text-sm text-gray-500 uppercase tracking-widest leading-relaxed max-w-2xl">
                        {topic.desc}
                    </p>
                </div>
            </div>

            {/* Technical Decoration */}
            <div className="absolute bottom-4 right-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <span className="font-mono text-[10px] text-white">SYSTEM_EXP_0x{index.toString(16)}</span>
            </div>
        </motion.div>
    );
};

const Innovation: React.FC = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
    const progressHeight = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

    return (
        <section ref={containerRef} className="relative py-32 px-6 md:px-12 lg:px-24 bg-[#0B0B0B] border-t border-white/5 overflow-hidden">
            {/* Massive Parallax Background Text */}
            <motion.div
                style={{ y: bgY }}
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden"
            >
                <h2 className="font-anton text-[25vw] leading-none text-white/[0.02] uppercase tracking-tighter text-center whitespace-nowrap">
                    INNOVATION
                </h2>
            </motion.div>

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 md:gap-24 relative z-10">
                {/* Left Side: Header & Progress */}
                <div className="md:w-1/3 sticky top-32 h-fit">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="mb-12"
                    >
                        <h2 className="font-anton text-5xl md:text-7xl text-white uppercase tracking-tighter mb-4">
                            RESEARCH & <br /> INNOVATION
                        </h2>
                        <div className="w-24 h-1 bg-[#FF5A00] shadow-[0_0_15px_rgba(255,90,0,0.5)] mb-8" />
                        <p className="font-mono text-gray-500 uppercase tracking-[0.2em] max-w-xs text-xs leading-relaxed">
                            Mapping the future of hardware-software synergy through internal labs and extreme engineering.
                        </p>
                    </motion.div>

                    {/* Progress Indicator */}
                    <div className="hidden md:block w-[1px] h-48 bg-white/5 relative mt-12 overflow-hidden">
                        <motion.div
                            style={{ scaleY: scrollYProgress, originY: 0 }}
                            className="absolute top-0 left-0 w-full h-full bg-[#FF5A00] shadow-[0_0_10px_rgba(255,100,0,0.5)]"
                        />
                        <div className="absolute top-0 left-[-4px] w-[9px] h-[1px] bg-[#FF5A00]" />
                        <div className="absolute bottom-0 left-[-4px] w-[9px] h-[1px] bg-white/20" />
                    </div>
                </div>

                {/* Right Side: Topics list */}
                <div className="md:w-2/3 flex flex-col">
                    {topics.map((topic, i) => (
                        <InnovationTopic key={i} topic={topic} index={i} />
                    ))}
                </div>
            </div>

            {/* Ambient Background Grid */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:60px_60px]" />
        </section>
    );
};

export default Innovation;
