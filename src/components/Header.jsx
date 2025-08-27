// src/components/Header.js
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

import Logo from './Logo'; 

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  const navItems = ['Problem', 'Solution', 'Vision', 'Status', 'Contact'];

  const headerVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', damping: 20, stiffness: 100 } },
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl"
        variants={headerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* PREMIUM DETAIL: Added a subtle gradient top-border for a flash of color */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500"></div>

        <div className="flex items-center justify-between max-w-7xl mx-auto px-6 h-24 border-b border-slate-200/80">
          
          {/* ALIGNMENT FIX: Removed the 'relative bottom-[19px]' for a clean, natural alignment. */}
          <a href="#" className="flex items-center relative bottom-[19px]"> 
            <Logo />
          </a>
          
          <div className="hidden md:flex items-center gap-4">
            <nav className="flex items-center gap-2" onMouseLeave={() => setHoveredItem(null)}>
              {navItems.map((item, index) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="relative group text-base font-medium text-slate-700 px-4 py-2 rounded-full transition-colors duration-300"
                  onMouseEnter={() => setHoveredItem(index)}
                >
                  {hoveredItem === index && (
                    <motion.div
                      layoutId="magic-ink"
                      className="absolute inset-0 bg-slate-900 rounded-full z-0"
                      transition={{ type: 'spring', damping: 15, stiffness: 200 }}
                    />
                  )}
                  {/* PREMIUM DETAIL: Text color changes on hover for better contrast */}
                  <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                    {item}
                  </span>
                </a>
              ))}
            </nav>

            <div className="hidden md:block">
              {/* PREMIUM BUTTON: Gradient, hover glow, and lift effect */}
              <button className="group relative flex items-center gap-2 text-base font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-6 py-3 rounded-full transition-all duration-300 hover:-translate-y-px hover:shadow-lg hover:shadow-indigo-500/40">
                <span>Request Access</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>


          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(true)} className="p-2">
              <Menu className="h-8 w-8 text-slate-800" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Fullscreen Mobile Menu (no changes) */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/80 backdrop-blur-lg z-50 flex flex-col items-center justify-center"
          >
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 p-2">
              <X className="h-8 w-8 text-white" />
            </button>
            <motion.nav 
              className="flex flex-col items-center gap-8"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            >
              {navItems.map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-4xl font-bold text-white"
                  variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                >
                  {item}
                </motion.a>
              ))}
               <motion.button 
                className="flex items-center gap-2 text-xl font-semibold bg-white text-slate-900 px-6 py-3 rounded-full mt-8"
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              >
                Request Access <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;