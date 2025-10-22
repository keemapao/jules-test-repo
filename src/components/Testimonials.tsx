// src/components/Testimonials.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';

const Testimonials: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
      className="py-20"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold font-anybody text-center mb-12">
          What Our Members Say
        </h2>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          {assets.testimonials.map((testimonial, index) => (
            <motion.div
              className="testimonial-item bg-gray-100 p-8 rounded-lg"
              key={index}
              variants={item}
            >
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-24 h-24 rounded-full mx-auto"
              />
              <h3 className="text-xl font-bold mt-4">{testimonial.name}</h3>
              <h4 className="text-gray-500">{testimonial.company}</h4>
              <p className="mt-4">{testimonial.quote}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Testimonials;
