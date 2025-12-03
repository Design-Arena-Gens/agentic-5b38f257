'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="py-12 px-4 bg-gradient-to-b from-white to-gray-100">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-8">
            <h2 className="text-4xl font-bold gradient-text mb-4 font-[family-name:var(--font-fredoka)]">
              JAX & NINO
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A Pixar-style miniature adventure showcasing friendship, determination,
              and the magic of ultra-detailed 3D animation
            </p>
          </div>

          <div className="flex justify-center gap-8 mb-8">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="text-6xl cursor-pointer"
            >
              🚙
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="text-6xl cursor-pointer"
            >
              🤖
            </motion.div>
          </div>

          <div className="border-t border-gray-300 pt-8">
            <p className="text-gray-500 text-sm">
              © 2025 JAX & NINO Adventures. A miniature world of endless possibilities.
            </p>
            <p className="text-gray-400 text-xs mt-2">
              Created with ❤️ using Next.js, React, and Framer Motion
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-gray-600">
            <span className="px-4 py-2 bg-white rounded-full shadow-sm">
              🎬 Pixar Style
            </span>
            <span className="px-4 py-2 bg-white rounded-full shadow-sm">
              🎨 3D Animation
            </span>
            <span className="px-4 py-2 bg-white rounded-full shadow-sm">
              📐 Miniature World
            </span>
            <span className="px-4 py-2 bg-white rounded-full shadow-sm">
              ⏱️ 8 Seconds
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
