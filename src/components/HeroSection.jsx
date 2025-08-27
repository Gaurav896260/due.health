// src/components/HeroSection.js
import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  // Animation variants for Framer Motion for a staggered fade-in effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-white py-20 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Text Content */}
        <motion.div
          className="text-center md:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6 font-serif"
          >
            Unlock Your Practice’s <br />
            <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
              Hidden Revenue
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-slate-600 max-w-xl mx-auto md:mx-0 mb-12 font-light"
          >
            Revolutionary revenue cycle intelligence that helps medical practices recover{" "}
            <span className="text-pink-500 font-semibold">millions in missed payments</span>{" "}
            without changing systems or adding staff.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          >
            <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-pink-500 to-orange-500 text-white font-bold shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out">
              Request Early Access
            </button>
            <button className="px-8 py-4 rounded-xl border border-slate-300 text-slate-700 font-bold hover:border-pink-500 hover:text-pink-500 transition-all duration-300">
              Watch Demo
            </button>
          </motion.div>
        </motion.div>

        {/* Right Column: Lottie Animation */}
        <motion.div 
          className="flex justify-center items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
        >
          <DotLottieReact
            src="https://lottie.host/4a9cb58c-5945-4217-9efc-50af6d16d477/pXaGeC0nR2.lottie"
            loop
            autoplay
            style={{ maxWidth: '1000px', width: '800%' }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;