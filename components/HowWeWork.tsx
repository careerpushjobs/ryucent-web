import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const steps = [
    { step: "Discovery", desc: "Understand goals & constraints." },
    { step: "Prototype", desc: "Rapid iterations." },
    { step: "Deploy", desc: "Production-ready integration." },
    { step: "Scale", desc: "Optimization & support." }
];

const HowWeWork: React.FC = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });
    return (
        <section className="py-32 px-6 bg-[#0B0B0B] text-white overflow-hidden">
            <div className="max-w-6xl mx-auto text-center">
                <motion.h2 ref={ref} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="font-anton text-5xl md:text-7xl mb-20 uppercase tracking-tight">HOW WE WORK</motion.h2>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative mt-16">
                    <div className="hidden md:block absolute top-[28px] left-[10%] w-[80%] h-[1px] bg-white/10 z-0" />
                    <div className="hidden md:block absolute top-[28px] left-[10%] h-[1.5px] bg-[#FF5A00] z-0 shadow-[0_0_15px_rgba(255,90,0,1)] transition-all duration-1000 origin-left" style={{ transform: isInView ? 'scaleX(1)' : 'scaleX(0)', width: '80%' }} />

                    {steps.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.2 + i * 0.2, duration: 0.6 }}
                            className="relative z-10 w-full md:w-1/4 flex flex-col items-center mb-16 md:mb-0"
                        >
                            <div className="w-14 h-14 rounded-full bg-[#111] border-2 border-[#FF5A00] flex items-center justify-center font-mono text-[#FF5A00] text-xl font-bold mb-6 shadow-[0_0_20px_rgba(255,90,0,0.3)] bg-[#0B0B0B]">
                                {i + 1}
                            </div>
                            <h3 className="font-anton text-2xl mb-2 uppercase tracking-wide">{s.step}</h3>
                            <p className="font-mono text-xs text-gray-500 uppercase tracking-widest px-4">{s.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowWeWork;
