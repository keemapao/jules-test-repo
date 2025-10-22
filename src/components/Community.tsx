// src/components/Community.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';

const Community: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-20 text-center"
    >
      <h2 className="text-4xl font-bold font-anybody">
        A mix of every kind of
        <br />
        creative misfit.
      </h2>
      <p className="text-lg mt-4 max-w-2xl mx-auto">
        Founders, engineers, filmmakers, writers, scientists, artists — all
        under one roof. You might be debugging a robot next to someone writing
        a research paper, or helping a friend light a shot for their
        documentary.
      </p>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container mx-auto px-6 mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
      >
        {Object.values(assets.community).map((image, index) => (
          <motion.img
            key={index}
            src={image}
            alt={`Community Image ${index + 1}`}
            className="rounded-lg"
            variants={item}
          />
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Community;
