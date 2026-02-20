import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const Section: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    return (
        <motion.section
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className={`min-h-[70vh] flex flex-col justify-center px-6 md:px-24 py-20 ${className}`}
        >
            {children}
        </motion.section>
    );
};

const Vision: React.FC = () => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
        setIsLoaded(true);
    }, []);

    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <div ref={containerRef} className="bg-[#0B0B0B] text-white selection:bg-[#FF5A00] selection:text-black">
            {/* Hero Section */}
            <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden border-b border-white/5 bg-[#0B0B0B]">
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
                <div className="absolute inset-0 z-0 bg-black/40 pointer-events-none" />
                <div className="absolute inset-0 z-10 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none mix-blend-overlay" />

                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
                    className="relative z-20 text-center px-4"
                >
                    <h1 className="font-anton text-5xl md:text-9xl tracking-tighter uppercase mb-4 text-white mix-blend-overlay">
                        Vision
                    </h1>
                    <div className="h-[1px] w-24 bg-[#FF5A00] mx-auto mb-8 shadow-[0_0_15px_rgba(255,90,0,0.5)]" />
                    <h2 className="text-gray-400 font-mono text-sm md:text-xl uppercase tracking-[0.3em]">
                        Engineering Intelligence Where It Matters
                    </h2>
                </motion.div>
            </section>

            {/* Intro Story */}
            <Section>
                <div className="max-w-4xl">
                    <motion.p
                        className="text-2xl md:text-5xl font-light leading-tight text-white mb-12"
                    >
                        Technology has advanced rapidly over the past decade.
                    </motion.p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-400 md:text-xl leading-relaxed">
                        <p>Artificial intelligence analyzes vast datasets. Automation accelerates workflows. Cloud systems scale faster than ever before.</p>
                        <p className="text-white border-l border-[#FF5A00]/30 pl-6">Yet across industries, a critical gap remains.</p>
                    </div>
                </div>
            </Section>

            {/* The Gap */}
            <Section className="bg-white/5">
                <div className="max-w-4xl ml-auto text-right">
                    <h3 className="font-anton text-3xl md:text-6xl uppercase mb-8 text-[#FF5A00]">The Critical Gap</h3>
                    <p className="text-xl md:text-3xl font-light leading-relaxed mb-6">
                        Many solutions are designed far from the environments they are meant to serve.
                    </p>
                    <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
                        Software is often built without stepping onto factory floors, without observing real workflows, and without understanding the constraints faced by the people using it every day.
                    </p>
                    <div className="mt-12 flex justify-end">
                        <div className="px-6 py-3 border border-white/20 font-mono text-xs uppercase tracking-widest">
                            The result: theory over reality
                        </div>
                    </div>
                </div>
            </Section>

            {/* Understanding Before Engineering */}
            <Section>
                <div className="max-w-5xl">
                    <h4 className="font-anton text-xl tracking-[0.5em] uppercase text-[#FF5A00] mb-4">01 / Methodology</h4>
                    <h3 className="font-anton text-4xl md:text-7xl uppercase mb-12">Understanding Before Engineering</h3>

                    <div className="space-y-12">
                        <p className="text-2xl md:text-4xl font-light leading-snug">
                            At Ryucent Technologies, we believe intelligence begins with observation.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-white/10">
                            <div>
                                <span className="block font-mono text-[#FF5A00] mb-4">01. Manufacturing</span>
                                <p className="text-gray-400">Lines operating under pressure, where every second matters.</p>
                            </div>
                            <div>
                                <span className="block font-mono text-[#FF5A00] mb-4">02. Maintenance</span>
                                <p className="text-gray-400">Technicians adapting to unexpected downtime and complex repairs.</p>
                            </div>
                            <div>
                                <span className="block font-mono text-[#FF5A00] mb-4">03. Research</span>
                                <p className="text-gray-400">Teams working within imperfect, real-world conditions.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Our Vision */}
            <Section className="relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-[#FF5A00]/5 -skew-x-12 transform origin-top translate-x-20" />
                <div className="max-w-4xl relative z-10">
                    <h4 className="font-anton text-xl tracking-[0.5em] uppercase text-[#FF5A00] mb-4">02 / Future</h4>
                    <h3 className="font-anton text-4xl md:text-7xl uppercase mb-12">Our Vision</h3>

                    <p className="text-2xl md:text-4xl font-light mb-8">
                        We envision a future where intelligence exists wherever decisions are made.
                    </p>

                    <div className="flex flex-col space-y-4 font-anton text-2xl md:text-4xl text-gray-600 uppercase">
                        <motion.span whileHover={{ color: "#FFF", x: 20 }} className="transition-all cursor-default">Not confined to dashboards.</motion.span>
                        <motion.span whileHover={{ color: "#FFF", x: 20 }} className="transition-all cursor-default">Not delayed by reports.</motion.span>
                        <motion.span whileHover={{ color: "#FF5A00", x: 20 }} className="transition-all cursor-default text-white">Embedded directly into complexity.</motion.span>
                    </div>

                    <p className="mt-12 text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl">
                        By combining artificial intelligence, computer vision, IoT ecosystems, and bespoke engineering, Ryucent builds systems that observe, learn, and respond in real time.
                    </p>
                </div>
            </Section>

            {/* Beyond Software */}
            <Section className="bg-[#111]">
                <div className="max-w-5xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1">
                            <h4 className="font-anton text-xl tracking-[0.5em] uppercase text-[#FF5A00] mb-4">03 / Systems</h4>
                            <h3 className="font-anton text-4xl md:text-7xl uppercase mb-8">Beyond Software</h3>
                            <p className="text-xl text-gray-400 leading-relaxed mb-8">
                                Many technology providers deliver software products. We engineer systems. That distinction matters.
                            </p>
                            <div className="inline-block px-10 py-6 border border-[#FF5A00]/40 rounded-sm">
                                <p className="text-white font-light text-2xl italic">"Solving modern challenges requires more than code. It requires integration."</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Engineering Responsibility */}
            <Section>
                <div className="max-w-4xl">
                    <h4 className="font-anton text-xl tracking-[0.5em] uppercase text-[#FF5A00] mb-4">04 / Ethics</h4>
                    <h3 className="font-anton text-4xl md:text-7xl uppercase mb-12">Engineering With Responsibility</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="p-8 border border-white/5 hover:border-[#FF5A00]/30 transition-colors">
                            <h5 className="font-anton text-xl uppercase mb-4">Empowering People</h5>
                            <p className="text-gray-400">Automation should empower people rather than replace understanding. Intelligence should simplify complexity without removing human agency.</p>
                        </div>
                        <div className="p-8 border border-white/5 hover:border-[#FF5A00]/30 transition-colors">
                            <h5 className="font-anton text-xl uppercase mb-4">Intentional Tech</h5>
                            <p className="text-gray-400">Our goal is not to introduce technology for its own sake. It is to create systems that improve clarity, safety, and efficiency.</p>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Looking Forward */}
            <Section className="min-h-screen text-center items-center">
                <div className="max-w-5xl">
                    <h3 className="font-anton text-5xl md:text-8xl uppercase mb-12 tracking-tight">Looking Forward</h3>
                    <div className="space-y-6 mb-16">
                        {["The boundary is disappearing.", "Machines are learning to see.", "Systems are learning to predict.", "Infrastructure is becoming aware."].map((text, i) => (
                            <motion.p
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.2 }}
                                className="text-2xl md:text-4xl font-light text-gray-400"
                            >
                                {text}
                            </motion.p>
                        ))}
                    </div>

                    <div className="p-12 border border-[#FF5A00]/20 bg-gradient-to-br from-[#FF5A00]/5 to-transparent">
                        <p className="text-2xl md:text-3xl text-white mb-6">
                            Ryucent exists to accelerate this transition responsibly, precisely, and with deep respect for the environments technology serves.
                        </p>
                        <p className="font-anton text-3xl md:text-5xl text-[#FF5A00] uppercase tracking-tighter">
                            The future belongs to systems that understand.
                        </p>
                    </div>
                </div>
            </Section>

            {/* What We Believe */}
            <section className="bg-white text-black py-24 px-6 md:px-24">
                <div className="max-w-6xl mx-auto">
                    <h3 className="font-anton text-4xl md:text-6xl uppercase mb-12 border-b border-black/10 pb-8">What We Believe</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-12">
                        {[
                            "Problems must be understood before they are optimized.",
                            "Technology should adapt to context.",
                            "Engineering requires observation, not assumption.",
                            "Intelligence belongs at the edge."
                        ].map((belief, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-start gap-6"
                            >
                                <span className="font-anton text-4xl text-[#FF5A00]">0{i + 1}</span>
                                <p className="text-2xl md:text-3xl font-light leading-tight">{belief}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-24 pt-12 border-t border-black/10 flex justify-between items-end">
                        <span className="font-anton text-3xl tracking-tighter">RYUCENT</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-gray-500">Vision Strategy / 2026</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Vision;
