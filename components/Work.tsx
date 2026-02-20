import React from 'react';
import { motion } from 'framer-motion';

const PROJECTS = [
  { title: "PHASE_ZERO", category: "Fullstack Engine", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" },
  { title: "QUANTUM_UI", category: "Interface Design", img: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=800" },
  { title: "NEURAL_LINK", category: "AI Integration", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" },
];

const Work: React.FC = () => {
  return (
    <section id="work" className="py-48 bg-[#050505]">
      <div className="container mx-auto px-6 max-w-7xl">
         <h4 className="text-[#00e5ff] font-black uppercase text-[10px] tracking-[0.6em] mb-16">[ 03. CASE STUDIES ]</h4>
        
        <div className="mt-20">
          {PROJECTS.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative border-b border-white/5 py-16 md:py-32 flex flex-col md:flex-row items-center justify-between transition-all duration-700 hover:px-8"
            >
              <div className="relative z-10 w-full md:w-auto">
                <span className="text-[#00e5ff] text-[10px] font-black tracking-[0.5em] uppercase block mb-6">{p.category}</span>
                <h3 className="text-7xl md:text-[11rem] font-anton text-white group-hover:text-[#00e5ff] transition-all duration-700 leading-none uppercase">
                  {p.title}
                </h3>
              </div>

              <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-0 group-hover:w-[500px] h-0 group-hover:h-[300px] opacity-0 group-hover:opacity-100 transition-all duration-1000 ease-in-out pointer-events-none z-0 overflow-hidden rounded-[3rem] shadow-[0_0_50px_rgba(0,229,255,0.2)]">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000" />
              </div>

              <div className="mt-16 md:mt-0 flex items-center space-x-10">
                <span className="text-white/10 text-[10px] font-black uppercase tracking-[0.4em] group-hover:text-white transition-colors">Launch Deployment</span>
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#00e5ff] group-hover:border-[#00e5ff] transition-all duration-500">
                  <span className="text-white group-hover:text-black font-black text-xl">↗</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;