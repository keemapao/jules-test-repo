// src/components/Hero.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';

const Hero: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative h-screen flex items-center justify-center text-white"
    >
      <img
        src={assets.heroBg}
        alt="Hero Background"
        className="absolute z-[-1] w-full h-full object-cover"
      />
      <div className="z-10 text-center">
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-6xl font-bold font-anybody"
        >
          Places for young creatives
          <br />
          beyond silicon valley.
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-xl mt-4"
        >
          Curated houses, labs, and retreats for your most focused work.
        </motion.p>
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-8 px-8 py-4 bg-white text-black font-bold rounded-full"
        >
          APPLY NOW
        </motion.button>
      </div>
    </motion.section>
  );
};

export default Hero;
