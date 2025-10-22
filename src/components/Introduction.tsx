// src/components/Introduction.tsx
import React from 'react';
import { motion } from 'framer-motion';

const Introduction: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-20 text-center"
    >
      <h2 className="text-4xl font-bold font-anybody">
        For the world's best talents to go
        <br />
        full-time on what they love.
      </h2>
      <p className="text-lg mt-4 max-w-2xl mx-auto">
        We host our programs year-round at our main campus in Bangalore and
        across sister campuses in Japan, USA, Romania, France, and Australia.
      </p>
    </motion.section>
  );
};

export default Introduction;
