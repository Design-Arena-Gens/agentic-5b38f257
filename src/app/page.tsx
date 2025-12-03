'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from '@/components/Hero';
import VideoScene from '@/components/VideoScene';
import Characters from '@/components/Characters';
import StoryTimeline from '@/components/StoryTimeline';
import Footer from '@/components/Footer';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <AnimatePresence>
      {isLoaded && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="min-h-screen"
        >
          <Hero />
          <VideoScene />
          <Characters />
          <StoryTimeline />
          <Footer />
        </motion.main>
      )}
    </AnimatePresence>
  );
}
