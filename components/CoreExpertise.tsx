import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const expertise = [
    {
        category: "AI / ML",
        skills: ["Predictive analytics", "YOLO detection pipelines", "TensorRT optimization", "LLM integrations"]
    },
    {
        category: "Vision Systems",
        skills: ["Dust detection", "Quality inspection", "OCR automation", "Defect detection"]
    },
    {
        category: "IoT + Edge AI",
        skills: ["Jetson deployments", "Sensor networks", "Real-time monitoring"]
    },
    {
        category: "Bespoke Systems",
        skills: ["Custom OS tools", "Industrial dashboards", "Hardware + software integration"]
    },
    {
        category: "App & Web Dev",
        skills: ["Customized app & website design + development", "Interactive dashboards", "Native mobile experiences", "Scalable cloud architectures"]
    }
];

const CoreExpertise: React.FC = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    return (
        <section className="pt-16 pb-32 px-6 md:px-12 lg:px-24 bg-[#0B0B0B] text-white">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    ref={ref}
                >
                    <h2 className="font-anton text-6xl md:text-8xl tracking-tight mb-4 uppercase">OUR EXPERTISE</h2>
                    <p className="font-mono text-xl text-[#FF5A00] mb-16 uppercase">Showcasing Capabilities</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
                    {expertise.map((exp, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, delay: i * 0.15 }}
                            className="border-t border-white/10 pt-6"
                        >
                            <h3 className="font-anton text-3xl mb-6 text-white uppercase">{exp.category}</h3>
                            <ul className="space-y-4">
                                {exp.skills.map((skill, j) => (
                                    <li key={j} className="flex items-center text-gray-300 font-inter text-lg">
                                        <span className="min-w-[6px] h-[6px] rounded-full bg-[#FF5A00] mr-4 shadow-[0_0_5px_rgba(255,90,0,0.8)]" />
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CoreExpertise;
