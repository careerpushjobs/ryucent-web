import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const GlassCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, backdropFilter: "blur(0px)" }}
      animate={isInView ? { opacity: 1, y: 0, backdropFilter: "blur(16px)" } : {}}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      className={`bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl ${className}`}
    >
      {children}
    </motion.div>
  );
};

const AboutSection: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className = "", id }) => {
  const ref = useRef(null);
  return (
    <section
      id={id}
      ref={ref}
      className={`min-h-screen flex flex-col justify-center px-6 md:px-24 py-32 relative overflow-hidden ${className}`}
    >
      {children}
    </section>
  );
};

const About: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <div ref={containerRef} className="bg-[#0B0B0B] text-white selection:bg-[#FF5A00] selection:text-black font-inter">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0B0B0B]">
        <motion.div
          className="absolute inset-0 z-0 opacity-[0.6]"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity,
          }}
          style={{
            background: 'radial-gradient(circle at 50% 50%, #FF5A00 0%, #0B0B0B 70%)',
            backgroundSize: '200% 200%',
            y: bgY
          }}
        />

        <div className="absolute inset-0 z-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none mix-blend-overlay" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
          className="relative z-10 text-center"
        >
          <h1 className="font-anton text-6xl md:text-[12vw] uppercase tracking-tighter leading-none mb-6">
            About Us
          </h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ delay: 1, duration: 1 }}
            className="h-[1px] bg-[#FF5A00] mb-8"
          />
          <h2 className="font-mono text-[#FF5A00] text-sm md:text-2xl uppercase tracking-[0.4em]">
            Why Ryucent Exists
          </h2>
        </motion.div>
      </section>

      {/* The Chicago Story */}
      <AboutSection className="bg-[#0B0B0B]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <GlassCard>
              <span className="font-mono text-[#FF5A00] text-xs uppercase tracking-widest mb-4 block">The Beginning</span>
              <p className="text-xl md:text-2xl font-light leading-relaxed text-gray-200">
                I started Ryucent after spending few years studying and living in the United States while completing my bachelor’s degree in Computer Science at the <span className="text-white font-medium">Illinois Institute of Technology in Chicago</span>.
              </p>
            </GlassCard>
          </div>
          <div className="order-1 md:order-2 space-y-8">
            <h3 className="font-anton text-4xl md:text-6xl uppercase tracking-tight">Chicago to Industrial Realty</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              During that time, I saw firsthand how deeply automation and intelligent systems were integrated into everyday industrial environments. Factories relied on computer vision for inspection, workflows were supported by real-time data, and <span className="text-white">Industry 4.0</span> was not treated as an experiment, it was simply how things operated.
            </p>
          </div>
        </div>
      </AboutSection>

      {/* The Question */}
      <AboutSection className="bg-[#0e0e0e]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            <p className="text-2xl md:text-5xl font-light leading-tight">
              Coming back home made me question why many businesses were still struggling to access or implement similar technologies.
            </p>
            <div className="h-24 w-[1px] bg-gradient-to-b from-[#FF5A00] to-transparent mx-auto" />
            <p className="text-gray-400 text-xl font-mono uppercase tracking-widest">
              Ryucent began as an attempt to understand how that gap could be reduced.
            </p>
          </motion.div>
        </div>
      </AboutSection>

      {/* Understanding Before Solving */}
      <AboutSection className="relative">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-[#FF5A00]/10 blur-[120px] rounded-full" />
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <h4 className="font-anton text-xl tracking-[0.6em] text-[#FF5A00] uppercase mb-4">Philosophy</h4>
            <h3 className="font-anton text-5xl md:text-8xl uppercase tracking-tighter">Understanding Before Solving</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlassCard className="md:col-span-2">
              <p className="text-2xl md:text-4xl font-light leading-tight mb-8">
                One thing I noticed early on is that many technology solutions are built far away from the environments they are meant to improve.
              </p>
              <div className="flex flex-wrap gap-4 font-mono text-xs uppercase tracking-widest text-gray-500">
                <span className="px-4 py-2 border border-white/5 rounded-full">Remote Assumptions</span>
                <span className="px-4 py-2 border border-white/5 rounded-full">Disconnected Design</span>
                <span className="px-4 py-2 border border-white/5 rounded-full">The Theoretical Gap</span>
              </div>
            </GlassCard>
            <GlassCard className="flex flex-col justify-center">
              <p className="text-gray-400 leading-relaxed italic text-lg">
                "Technology should adapt to people and workflows, not the other way around."
              </p>
            </GlassCard>
          </div>
        </div>
      </AboutSection>

      {/* Onsite Methodology */}
      <AboutSection className="bg-white text-black">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1 space-y-8">
              <h3 className="font-anton text-4xl md:text-7xl uppercase leading-none">We Go Where the Problems Live.</h3>
              <p className="text-xl md:text-2xl font-light leading-relaxed">
                I wanted to build a company where developers and engineers are willing to go onsite, see the process themselves, and understand constraints before proposing a solution.
              </p>
            </div>
            <div className="flex-1 grid grid-cols-1 gap-4 w-full">
              {["Factory Floors", "Workshops", "Research Labs", "Supply Lines"].map((place, i) => (
                <motion.div
                  key={place}
                  initial={{ x: 50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 border-b border-black/10 flex justify-between items-center group cursor-default"
                >
                  <span className="font-anton text-2xl uppercase">{place}</span>
                  <span className="font-mono text-[#FF5A00] opacity-0 group-hover:opacity-100 transition-opacity">EXPLORE / 0{i + 1}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </AboutSection>

      {/* Signature Quote */}
      <AboutSection className="min-h-[70vh] flex items-center justify-center text-center bg-[#0B0B0B]">
        <div className="max-w-4xl px-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <span className="absolute -top-12 -left-8 text-[#FF5A00] text-9xl font-anton opacity-20">"</span>
            <blockquote className="font-anton text-3xl md:text-6xl uppercase tracking-tight text-white leading-tight mb-8">
              Some problems can’t be <span className="text-[#FF5A00]">understood</span> from a screen. You have to stand where they <span className="text-[#FF5A00]">happen</span>.
            </blockquote>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col items-center"
            >
              <span className="font-mono text-[#FF5A00] text-sm md:text-xl uppercase tracking-[0.3em] font-bold">Shubhankar Mishra</span>
              <span className="text-gray-500 text-[10px] md:text-xs uppercase tracking-[0.2em] mt-2">Founder / Ryucent Technologies</span>
            </motion.div>
            <span className="absolute -bottom-20 -right-8 text-[#FF5A00] text-9xl font-anton opacity-20">"</span>
          </motion.div>
        </div>
      </AboutSection>

      {/* What I Enjoy Building */}
      <AboutSection>
        <div className="max-w-6xl mx-auto">
          <h3 className="font-anton text-4xl md:text-7xl uppercase mb-16">Intersection of Curiosity</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Computer Vision", desc: "Automating inspection workflows using visual intelligence." },
              { title: "IoT Systems", desc: "Bridging the gap between physical sensors and digital insight." },
              { title: "Bespoke Software", desc: "Designing custom tools when existing solutions fall short." },
              { title: "AI Integration", desc: "Embedding intelligence directly into operational pipelines." }
            ].map((item, i) => (
              <GlassCard key={i} className="hover:border-[#FF5A00]/50 transition-colors group">
                <h5 className="font-anton text-xl uppercase mb-4 text-[#FF5A00]">{item.title}</h5>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </AboutSection>

      {/* Looking Ahead */}
      <AboutSection className="bg-[#0e0e0e]">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
          <h4 className="font-anton text-xl tracking-[0.5em] text-[#FF5A00] uppercase mb-8">Looking Ahead</h4>
          <h3 className="font-anton text-4xl md:text-8xl uppercase mb-12 tracking-tighter">BEYOND SERVICES</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left w-full mt-12">
            <div className="p-10 border border-white/5 rounded-2xl bg-gradient-to-br from-white/[0.02] to-transparent">
              <h5 className="font-anton text-2xl uppercase mb-4">SaaS & Products</h5>
              <p className="text-gray-400 font-light text-lg">
                I am interested in building standalone software products that make advanced technology easier to adopt without requiring massive resources.
              </p>
            </div>
            <div className="p-10 border border-white/5 rounded-2xl bg-gradient-to-br from-white/[0.02] to-transparent">
              <h5 className="font-anton text-2xl uppercase mb-4">Democratizing Innovation</h5>
              <p className="text-gray-400 font-light text-lg">
                Innovation should not be limited to large companies. If smaller businesses have access to the right tools, they can build incredible things.
              </p>
            </div>
          </div>
        </div>
      </AboutSection>

      {/* Moving Forward Footer */}
      <section className="py-32 px-6 md:px-24 bg-white text-black">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="max-w-2xl">
            <h3 className="font-anton text-5xl md:text-8xl uppercase mb-8">Moving Forward</h3>
            <p className="text-2xl md:text-4xl font-light leading-tight">
              Ryucent is still growing. There is a lot to explore, experiment with, and learn.
            </p>
          </div>
          <div className="text-right">
            <span className="block font-anton text-3xl tracking-tighter mb-2">RYUCENT</span>
            <p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#FF5A00] mb-4">Founder: Shubhankar Mishra</p>
            <p className="font-mono text-xs uppercase tracking-widest text-gray-500 max-w-xs ml-auto">
              Understand honestly. Work closely. Build useful technology.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;