'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden scene-bg">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              x: [null, Math.random() * window.innerWidth],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 z-10 text-center">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-7xl md:text-9xl font-bold mb-6 gradient-text font-[family-name:var(--font-fredoka)]">
            JAX & NINO
          </h1>
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-2xl md:text-4xl text-gray-700 mb-4 font-[family-name:var(--font-fredoka)]">
            A Miniature Adventure
          </p>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            Experience the thrilling journey through a Pixar-style miniature valley where
            friendship, speed, and determination collide in stunning 3D animation
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 0.6,
            delay: 0.8,
            type: "spring",
            stiffness: 200
          }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <a
            href="#scene"
            className="px-8 py-4 bg-jax-red text-white rounded-full font-bold text-lg shadow-pixar hover:shadow-pixar-hover hover:scale-105 transition-all duration-300"
          >
            Watch the Scene
          </a>
          <a
            href="#characters"
            className="px-8 py-4 bg-nino-blue text-white rounded-full font-bold text-lg shadow-pixar hover:shadow-pixar-hover hover:scale-105 transition-all duration-300"
          >
            Meet the Characters
          </a>
        </motion.div>

        {/* Animated miniature elements */}
        <div className="mt-20 relative h-32">
          <motion.div
            className="absolute left-1/4 top-0"
            animate={{
              x: [0, 100, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="text-6xl">🚙</div>
          </motion.div>
          <motion.div
            className="absolute right-1/4 top-0"
            animate={{
              x: [0, -80, 0],
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          >
            <div className="text-5xl">🤖</div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FFF8F0] to-transparent" />
    </section>
  );
}
