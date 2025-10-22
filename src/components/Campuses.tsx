// src/components/Campuses.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';

const Campuses: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-20 text-center"
    >
      <h2 className="text-4xl font-bold font-anybody mb-12">Our Campuses</h2>
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="campus-item">
          <img src={assets.campuses.romania} alt="Romania" className="rounded-lg" />
          <h3 className="text-2xl font-bold mt-4">Romania</h3>
        </div>
        <div className="campus-item">
          <img src={assets.campuses.india} alt="India" className="rounded-lg" />
          <h3 className="text-2xl font-bold mt-4">India</h3>
        </div>
        <div className="campus-item">
          <img src={assets.campuses.japan} alt="Japan" className="rounded-lg" />
          <h3 className="text-2xl font-bold mt-4">Japan</h3>
        </div>
        <div className="campus-item">
          <img src={assets.campuses.france} alt="France" className="rounded-lg" />
          <h3 className="text-2xl font-bold mt-4">France</h3>
        </div>
      </div>
    </motion.section>
  );
};

export default Campuses;
