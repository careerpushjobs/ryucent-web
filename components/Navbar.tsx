import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  isVisible: boolean;
  isForcedHidden?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isVisible, isForcedHidden = false }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const menuItems = [
    { name: "Vision", path: "/vision" },
    { name: "About us", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Connect", path: "/connect" }
  ];

  return (
    <AnimatePresence>
      {isVisible && !isForcedHidden && (
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="fixed top-8 left-0 w-full z-[100] flex justify-center px-6"
        >
          <div className="w-full max-w-5xl bg-[#121212]/80 backdrop-blur-xl border border-white/5 rounded-2xl py-3 px-6 md:px-10 flex justify-between items-center shadow-2xl">
            <Link to="/" className="font-anton text-2xl tracking-tighter text-white hover:text-[#FF5A00] transition-colors">
              RYUCENT
            </Link>

            <div className="hidden md:flex space-x-12 items-center">
              {menuItems.map((item) => (
                item.path.startsWith('#') ? (
                  <a
                    key={item.name}
                    href={item.path}
                    className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 hover:text-[#FF5A00] transition-all"
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-all ${location.pathname === item.path ? 'text-[#FF5A00]' : 'text-gray-400 hover:text-[#FF5A00]'
                      }`}
                  >
                    {item.name}
                  </Link>
                )
              ))}
            </div>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="md:hidden group w-10 h-10 rounded-lg border border-white/5 flex flex-col items-center justify-center space-y-1 hover:bg-white/5 transition-all"
            >
              <div className="w-5 h-[1.5px] bg-white group-hover:bg-[#FF5A00] transition-colors" />
              <div className="w-5 h-[1.5px] bg-white group-hover:bg-[#FF5A00] transition-colors" />
            </button>
          </div>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ clipPath: "circle(0% at 90% 10%)" }}
                animate={{ clipPath: "circle(150% at 90% 10%)" }}
                exit={{ clipPath: "circle(0% at 90% 10%)" }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                className="fixed inset-0 bg-[#FF5A00] z-[101] flex flex-col items-center justify-center p-12 overflow-hidden"
              >
                {/* Large background decorative text */}
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none overflow-hidden select-none">
                  <span className="font-anton text-[40vw] text-black whitespace-nowrap">RYUCENT</span>
                </div>

                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="absolute top-12 right-12 text-[#0B0B0B] text-[10px] font-bold uppercase tracking-widest border border-black/20 px-8 py-4 rounded-full hover:bg-black/10 transition-all z-10"
                >
                  Close
                </button>

                <div className="flex flex-col items-center space-y-6 relative z-10">
                  {menuItems.map((item, i) => (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + (i * 0.1) }}
                      key={item.name}
                    >
                      {item.path.startsWith('#') ? (
                        <a
                          href={item.path}
                          onClick={() => setIsMenuOpen(false)}
                          className="font-anton text-6xl text-[#0B0B0B] hover:scale-110 transition-transform uppercase tracking-tighter block"
                        >
                          {item.name}
                        </a>
                      ) : (
                        <Link
                          to={item.path}
                          onClick={() => setIsMenuOpen(false)}
                          className="font-anton text-6xl text-[#0B0B0B] hover:scale-110 transition-transform uppercase tracking-tighter block"
                        >
                          {item.name}
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="absolute bottom-12 left-12">
                  <span className="font-mono text-[10px] text-black/40 uppercase tracking-[0.3em]">Ryucent / Industrial / 2026</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

export default Navbar;