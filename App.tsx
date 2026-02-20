import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import WhatWeDo from './components/WhatWeDo';
import CoreExpertise from './components/CoreExpertise';
import Industries from './components/Industries';
import HowWeWork from './components/HowWeWork';
import MovingGradient from './components/MovingGradient';
import WhyRyucent from './components/WhyRyucent';
import Innovation from './components/Innovation';
import Connect from './components/Connect';
import CustomCursor from './components/CustomCursor';
import Vision from './components/Vision';
import About from './components/About';
import Products from './components/Products';
import { AnimatePresence, motion } from 'framer-motion';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const HomePage: React.FC<{ isLoading: boolean; setIsNavbarForcedHidden: (hidden: boolean) => void }> = ({ isLoading, setIsNavbarForcedHidden }) => {
  return (
    <div className={isLoading ? "invisible h-screen overflow-hidden" : "visible"}>
      <Hero isLoaded={!isLoading} />
      <WhatWeDo />
      <CoreExpertise />
      <MovingGradient />
      <Industries />
      <HowWeWork />
      <WhyRyucent onVisibilityChange={(hidden) => setIsNavbarForcedHidden(hidden)} />
      <Innovation />
    </div>
  );
};

const AppContent: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [showNavbar, setShowNavbar] = useState(false);
  const [isNavbarForcedHidden, setIsNavbarForcedHidden] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);

    const handleScroll = () => {
      const isHome = location.pathname === '/';
      setShowNavbar(!isHome || window.scrollY > 600);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount and path change

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [location.pathname]);

  return (
    <main className="relative min-h-screen bg-[#0B0B0B]">
      <CustomCursor />

      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            exit={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 bg-[#0B0B0B] z-[9999] flex items-center justify-center overflow-hidden"
          >
            <div className="flex flex-col items-center">
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-white font-anton text-6xl md:text-8xl tracking-tight"
              >
                RYUCENT
              </motion.h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "200px" }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="h-[1px] bg-[#FF5A00] mt-4 shadow-[0_0_15px_rgba(255,90,0,0.5)]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar isVisible={showNavbar} isForcedHidden={isNavbarForcedHidden} />

      <Routes>
        <Route path="/" element={<HomePage isLoading={isLoading} setIsNavbarForcedHidden={setIsNavbarForcedHidden} />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/connect" element={<Connect />} />
      </Routes>

      <footer className="bg-[#0B0B0B] border-t border-white/5 py-12 md:py-16 px-6 text-center relative overflow-hidden">
        <div className="relative z-10 flex flex-col items-center">
          <p className="font-anton text-3xl text-white mb-6 uppercase tracking-tighter">RYUCENT TECHNOLOGIES</p>
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-12 mb-8 text-[10px] uppercase tracking-[0.3em] font-bold text-gray-500">
            <a href="https://www.linkedin.com/company/ryucent-technologies/" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF5A00] transition-colors">LinkedIn</a>
            <Link to="/connect" className="hover:text-[#FF5A00] transition-colors">Contact</Link>
          </div>
          <p className="font-mono text-[9px] text-gray-600 uppercase tracking-widest">&copy; 2026 Ryucent Technologies. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Subtle Technical Texture */}
      <div className="fixed inset-0 pointer-events-none z-[1000] opacity-[0.015] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </main>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppContent />
    </BrowserRouter>
  );
};

export default App;