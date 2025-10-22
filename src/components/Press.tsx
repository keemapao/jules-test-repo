// src/components/Press.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';

const Press: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-20"
    >
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="press-item text-center">
          <img src={assets.press.logo1} alt="Press Logo 1" className="mx-auto" />
          <img src={assets.press.image1} alt="Press Image 1" className="mt-4" />
          <p className="mt-4">At LocalHost, these Gen Z are building AI, robotics, and hardware solutions, reminiscent of early Silicon Valley.</p>
          <a href="https://timesofindia.indiatimes.com/technology/tech-news/video-of-indias-gen-z-ai-founders-building-robotics-and-voice-assistants-in-a-locked-hacker-house-goes-viral/articleshow/121949388.cms" className="mt-4 inline-block text-blue-500">READ ARTICLE</a>
        </div>
        <div className="press-item text-center">
          <img src={assets.press.logo2} alt="Press Logo 2" className="mx-auto" />
          <img src={assets.press.image2} alt="Press Image 2" className="mt-4" />
          <p className="mt-4">LocalHost caters to students and young founders; providing space and a like-minded community to solve fundamental problems.</p>
          <a href="https://in.mashable.com/tech/95731/video-of-young-desi-ai-founders-at-bengalurus-hacker-house-delights-the-internet-silicon-valley-vibe" className="mt-4 inline-block text-blue-500">READ ARTICLE</a>
        </div>
        <div className="press-item text-center">
          <img src={assets.press.logo3} alt="Press Logo 3" className="mx-auto" />
          <img src={assets.press.image3} alt="Press Image 3" className="mt-4" />
          <p className="mt-4">Currently, 10 youngsters are living in a leafy villa in HSR Layout, while five others are working out of hardware labs in Delhi.</p>
          <a href="https://www.deccanherald.com/india/karnataka/bengaluru/inside-hsr-layout-s-viral-hacker-house-3594358" className="mt-4 inline-block text-blue-500">READ ARTICLE</a>
        </div>
      </div>
    </motion.section>
  );
};

export default Press;
