// src/components/FAQ.tsx
import React from 'react';
import { motion } from 'framer-motion';

const FAQ: React.FC = () => {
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
          Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="faq-item bg-gray-100 p-8 rounded-lg">
            <h3 className="text-xl font-bold">What's the age limit?</h3>
          </div>
          <div className="faq-item bg-gray-100 p-8 rounded-lg">
            <h3 className="text-xl font-bold">Do I need to be technical?</h3>
          </div>
          <div className="faq-item bg-gray-100 p-8 rounded-lg">
            <h3 className="text-xl font-bold">I applied. what happens next?</h3>
          </div>
          <div className="faq-item bg-gray-100 p-8 rounded-lg">
            <h3 className="text-xl font-bold">How do you judge applications?</h3>
          </div>
          <div className="faq-item bg-gray-100 p-8 rounded-lg">
            <h3 className="text-xl font-bold">Do I need to have a company?</h3>
          </div>
          <div className="faq-item bg-gray-100 p-8 rounded-lg">
            <h3 className="text-xl font-bold">Can you invest in my company?</h3>
          </div>
          <div className="faq-item bg-gray-100 p-8 rounded-lg">
            <h3 className="text-xl font-bold">Can we apply if we have investors?</h3>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default FAQ;
