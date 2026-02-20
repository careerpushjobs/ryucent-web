import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const CAPABILITIES = [
  {
    id: "01",
    title: "Intelligence",
    desc: "Machine learning models designed for industrial predictive analysis and quality assurance.",
    category: "AI / ML",
    stats: ["PREDICTION ACCURACY: 99.4%", "LATENCY: <12MS", "MODELS: TENSOR-R"]
  },
  {
    id: "02",
    title: "Automation",
    desc: "Software integration for SCADA and PLC machine orchestration and control.",
    category: "Systems",
    stats: ["LOGIC: IEC-61131", "INTEGRATION: SIEMENS/ABB", "UPTIME: 99.99%"]
  },
  {
    id: "03",
    title: "Connectivity",
    desc: "Sensor mesh networks for real-time facility telemetry and operational monitoring.",
    category: "IoT",
    stats: ["PROTOCOL: MQTT/OPC-UA", "NODES: 10K+", "SECURITY: AES-256"]
  },
  {
    id: "04",
    title: "Applications",
    desc: "Professional software development focused on high-performance industrial tools.",
    category: "Dev",
    stats: ["STACK: RUST/NEXTJS", "DEPLOY: EDGE", "UX: INDUSTRIAL-G"]
  }
];

const ServiceCard: React.FC<{ service: typeof CAPABILITIES[0], index: number }> = ({ service, index }) => {
  return (
    <motion.div
      className="relative flex-shrink-0 w-[80vw] md:w-[40vw] h-[60vh] md:h-[500px] bg-[#0B0B0B] border border-white/5 rounded-[2rem] p-8 md:p-12 overflow-hidden group hover:border-[#FF5A00]/40 transition-colors duration-700"
    >
      {/* Background Index */}
      <div className="absolute top-[-10%] right-[-5%] font-anton text-[25vw] md:text-[15vw] text-white/5 group-hover:text-[#FF5A00]/5 transition-colors duration-700 select-none">
        {service.id}
      </div>

      {/* Decorative Technical Lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-12 right-12 flex space-x-2">
        <div className="w-1 h-1 bg-[#FF5A00] animate-pulse" />
        <div className="w-1 h-1 bg-white/20" />
        <div className="w-1 h-1 bg-white/20" />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-between">
        <div>
          <span className="text-[10px] font-bold text-[#FF5A00] uppercase tracking-[0.4em] block mb-6">
            Module // {service.category}
          </span>
          <h3 className="text-4xl md:text-6xl font-anton text-white mb-6 uppercase tracking-tight group-hover:translate-x-2 transition-transform duration-500">
            {service.title}
          </h3>
          <p className="text-gray-500 text-lg font-light leading-relaxed max-w-sm">
            {service.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2 border-t border-white/5 pt-8 mt-auto">
          {service.stats.map((stat, i) => (
            <div key={i} className="flex justify-between items-center text-[9px] font-mono text-gray-600 uppercase tracking-widest">
              <span>{stat.split(":")[0]}</span>
              <span className="text-white/40">{stat.split(":")[1]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scanning Laser Effect */}
      <div className="absolute top-0 left-0 w-[2px] h-full bg-[#FF5A00]/20 blur-sm group-hover:translate-x-[40vw] transition-transform duration-[2s] ease-in-out pointer-events-none" />
    </motion.div>
  );
};

const Services: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Reduced transform and total height for a tighter, more intentional scroll feel
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-68%"]);

  return (
    <section
      id="capabilities"
      ref={containerRef}
      className="relative h-[350vh] bg-[#0F0F0F]"
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Section Header */}
        <div className="container mx-auto px-6 max-w-7xl mb-8 md:mb-12 relative z-20 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#FF5A00] font-bold uppercase text-[11px] tracking-[0.4em] mb-4 block">Engineered Solutions</span>
            <h2 className="text-6xl md:text-9xl font-anton text-white leading-none uppercase tracking-tighter">
              CAPABILITIES
            </h2>
          </motion.div>
        </div>

        {/* Horizontal Scroll Content */}
        <motion.div
          style={{ x }}
          className="flex space-x-6 md:space-x-12 px-6 md:px-[10vw] w-fit items-center"
        >
          {CAPABILITIES.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}

          <div className="flex-shrink-0 w-[40vw] md:w-[60vw] flex items-center justify-center pointer-events-none ml-12 md:ml-24">
            <span className="font-anton text-[12vw] text-white/5 uppercase select-none whitespace-nowrap">
              STABLE_CORE
            </span>
          </div>
        </motion.div>

        {/* Technical Progress Indicator */}
        <div className="absolute bottom-20 left-6 md:left-[10vw] flex items-center space-x-6 text-white/20 font-mono text-[10px] uppercase tracking-[0.5em]">
          <span>INIT</span>
          <div className="w-24 md:w-64 h-[2px] bg-white/5 relative">
            <motion.div
              style={{ scaleX: scrollYProgress }}
              className="absolute inset-0 bg-[#FF5A00] origin-left shadow-[0_0_10px_#FF5A00]"
            />
          </div>
          <span>SYST</span>
        </div>
      </div>
    </section>
  );
};

export default Services;