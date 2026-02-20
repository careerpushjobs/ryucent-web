import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const industries = [
    { title: "Manufacturing", id: "01", details: "Precision Robotics & Industrial IoT" },
    { title: "Automotive", id: "02", details: "Autonomous Systems & EV Architecture" },
    { title: "Logistics", id: "03", details: "Supply Chain Intelligence & Automation" },
    { title: "Smart Infrastructure", id: "04", details: "Urban Analytics & Grid Optimization" },
    { title: "Marketing Businesses", id: "05", details: "AI-Driven Personalization & Consumer Analytics" },
    { title: "E-Commerce", id: "06", details: "Intelligent Logistics & Predictive Shopping" },
    { title: "Research Labs", id: "07", details: "R&D Acceleration & Technical Prototype" },
    { title: "Architecture Tech", id: "08", details: "Digital Twins & Physical Simulation" },
    { title: "New Frontiers", id: "++", details: "Always open to exploring new industries and unconventional challenges." }
];

const IndustryCard: React.FC<{ ind: typeof industries[0], index: number }> = ({ ind, index }) => {
    const cardRef = useRef(null);
    const isInView = useInView(cardRef, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative p-6 bg-white/[0.02] border border-white/10 hover:border-[#FF5A00]/50 transition-all duration-500 overflow-hidden"
        >
            {/* Index Corner */}
            <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
                <span className="font-mono text-xl font-bold text-white uppercase">{ind.id}</span>
            </div>

            {/* Hover Slide Effect */}
            <div className="absolute top-0 left-0 w-1 h-0 bg-[#FF5A00] group-hover:h-full transition-all duration-500" />

            <div className="relative z-10 flex flex-col justify-between h-full min-h-[140px]">
                <div>
                    <h3 className="font-anton text-2xl text-white uppercase tracking-tighter mb-3 group-hover:text-[#FF5A00] transition-colors">
                        {ind.title}
                    </h3>
                    <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest leading-relaxed">
                        {ind.details}
                    </p>
                </div>

                <div className="mt-6 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-6 h-[1px] bg-[#FF5A00]" />
                    <span className="font-mono text-[8px] text-[#FF5A00] uppercase tracking-widest">Sector_Active</span>
                </div>
            </div>

            {/* Corner Bracket (Bottom Right) */}
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20 group-hover:border-[#FF5A00]/50" />
        </motion.div>
    );
};

const Industries: React.FC = () => {
    return (
        <section id="industries" className="relative py-20 px-6 md:px-12 lg:px-24 bg-[#0B0B0B] overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h2 className="font-anton text-5xl md:text-7xl uppercase tracking-tighter text-white mb-4">
                            INDUSTRIES WE SERVE
                        </h2>
                        <div className="w-24 h-1 bg-[#FF5A00] shadow-[0_0_10px_rgba(255,90,0,0.5)]" />
                    </div>
                    <div className="max-w-sm">
                        <p className="font-mono text-[10px] text-white/30 uppercase tracking-[0.2em] leading-relaxed">
                            Deploying advanced technical infrastructure across diverse operational domains.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {industries.map((ind, i) => (
                        <IndustryCard key={i} ind={ind} index={i} />
                    ))}
                </div>
            </div>

            {/* Background Texture */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        </section>
    );
};

export default Industries;
