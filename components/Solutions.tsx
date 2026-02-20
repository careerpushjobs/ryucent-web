import React from 'react';
import { motion } from 'framer-motion';

const Solutions: React.FC = () => {
  return (
    <section id="expertise" className="py-48 bg-[#0B0B0B] overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-20 items-center">
          <div className="flex-1">
            <span className="text-[#FF5A00] font-bold uppercase text-[11px] tracking-[0.4em] mb-8 block">Expertise</span>
            <h3 className="text-5xl md:text-7xl font-anton text-white mb-8 uppercase leading-tight tracking-tighter">
              Bespoke systems for industrial <span className="text-[#FF5A00]">scaling.</span>
            </h3>
            <p className="text-gray-500 text-xl font-light leading-relaxed mb-10">
              We engineer custom software bridges connecting hardware to cloud intelligence. Our solutions ensure reliability and high performance across heavy industrial sectors.
            </p>
            <div className="flex flex-wrap gap-3">
              {["SCADA", "IIoT", "AI Ops", "PLC Logic"].map((tag) => (
                <span key={tag} className="px-5 py-2 bg-white/5 text-gray-400 text-[10px] font-bold uppercase tracking-widest rounded-lg border border-white/5">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="w-full md:w-1/3 aspect-square bg-[#0F0F0F] rounded-3xl border border-white/5 flex items-center justify-center relative overflow-hidden group">
            <span className="font-anton text-8xl text-white/5 group-hover:text-[#FF5A00]/10 transition-colors duration-500 select-none">RYUCENT</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;