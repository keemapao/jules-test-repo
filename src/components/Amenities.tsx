// src/components/Amenities.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';

const Amenities: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-20 text-center"
    >
      <h2 className="text-4xl font-bold font-anybody mb-12">What's Included</h2>
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        <div className="amenity-item">
          <img src={assets.amenities.privateApartment} alt="Private Apartment" className="mx-auto rounded-lg" />
          <h3 className="text-2xl font-bold mt-4">Your private apartment</h3>
        </div>
        <div className="amenity-item">
          <img src={assets.amenities.homeCookedMeals} alt="Home-cooked meals" className="mx-auto rounded-lg" />
          <h3 className="text-2xl font-bold mt-4">Home-cooked meals</h3>
        </div>
        <div className="amenity-item">
          <img src={assets.amenities.laundry} alt="Laundry" className="mx-auto rounded-lg" />
          <h3 className="text-2xl font-bold mt-4">Laundry's done for you</h3>
        </div>
        <div className="amenity-item">
          <img src={assets.amenities.wifi} alt="Wi-Fi & co-working" className="mx-auto rounded-lg" />
          <h3 className="text-2xl font-bold mt-4">Wi-Fi & co-working</h3>
        </div>
        <div className="amenity-item">
          <img src={assets.amenities.contentStudio} alt="Content studio" className="mx-auto rounded-lg" />
          <h3 className="text-2xl font-bold mt-4">Content studio</h3>
        </div>
        <div className="amenity-item">
          <img src={assets.amenities.hardwareLab} alt="Hardware lab access" className="mx-auto rounded-lg" />
          <h3 className="text-2xl font-bold mt-4">Hardware lab access</h3>
        </div>
      </div>
    </motion.section>
  );
};

export default Amenities;
