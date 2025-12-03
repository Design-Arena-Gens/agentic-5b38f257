'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function VideoScene() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="scene" className="py-20 px-4 bg-[#FFF8F0]">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-4 gradient-text font-[family-name:var(--font-fredoka)]">
            The Valley Chase
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            8 seconds of pure cinematic excitement • Ultra-detailed Pixar-style 3D animation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="pixar-card bg-white p-4 md:p-8 shadow-pixar"
        >
          {/* Scene Preview/Storyboard */}
          <div className="relative aspect-video bg-gradient-to-br from-[#87CEEB] via-[#B0E0E6] to-[#DEB887] rounded-2xl overflow-hidden shadow-inner">
            {!isPlaying ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => setIsPlaying(true)}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-jax-red rounded-full blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />
                  <div className="relative bg-jax-red text-white rounded-full p-8 shadow-pixar group-hover:shadow-pixar-hover group-hover:scale-110 transition-all duration-300">
                    <svg
                      className="w-16 h-16 ml-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </button>
              </div>
            ) : (
              <AnimatedScene onComplete={() => setIsPlaying(false)} />
            )}

            {/* Scene overlay info */}
            {!isPlaying && (
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent text-white">
                <h3 className="text-2xl font-bold mb-2">Morning in the Miniature Valley</h3>
                <p className="text-sm opacity-90">Click to watch the chase unfold</p>
              </div>
            )}
          </div>

          {/* Scene Details */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
              <div className="text-4xl mb-3">🎬</div>
              <h4 className="font-bold text-lg mb-2">Camera Style</h4>
              <p className="text-sm text-gray-600">
                Low tracking shot from left side, cinematic depth of field
              </p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl">
              <div className="text-4xl mb-3">☀️</div>
              <h4 className="font-bold text-lg mb-2">Lighting</h4>
              <p className="text-sm text-gray-600">
                Soft morning sun through trees, warm family film atmosphere
              </p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
              <div className="text-4xl mb-3">🎨</div>
              <h4 className="font-bold text-lg mb-2">Art Style</h4>
              <p className="text-sm text-gray-600">
                Ultra-detailed textures, high realism, Pixar-quality 3D
              </p>
            </div>
          </div>
        </motion.div>

        {/* Dialogue Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 space-y-4"
        >
          <h3 className="text-3xl font-bold text-center mb-8 font-[family-name:var(--font-fredoka)]">
            Scene Dialogue
          </h3>
          <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-red-50 to-red-100 rounded-2xl shadow-md">
            <div className="text-5xl">🚙</div>
            <div>
              <p className="font-bold text-jax-red text-lg mb-2">JAX</p>
              <p className="text-gray-700 italic">"Come on, Nino! If you're slow, we won't make it!"</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl shadow-md">
            <div className="text-5xl">🤖</div>
            <div>
              <p className="font-bold text-nino-blue text-lg mb-2">NINO</p>
              <p className="text-gray-700 italic">"Wait! This bag is too heavy!"</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AnimatedScene({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Background - Valley Scene */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#87CEEB] via-[#B0E0E6] to-[#DEB887]">
        {/* Sun rays */}
        <motion.div
          className="absolute top-10 right-20 w-40 h-40 bg-yellow-200 rounded-full blur-3xl opacity-60"
          animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.8, 0.6] }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        {/* Grass patches */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-0"
            style={{ left: `${i * 10}%` }}
            initial={{ y: 0 }}
            animate={{ y: [-2, 2, -2] }}
            transition={{ duration: 1 + i * 0.2, repeat: Infinity }}
          >
            <div className="w-8 h-12 bg-green-600 rounded-t-full opacity-40" />
          </motion.div>
        ))}

        {/* Path */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#8B7355] to-transparent opacity-50" />
      </div>

      {/* JAX - Red Jeep */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2"
        initial={{ x: -100 }}
        animate={{ x: window.innerWidth }}
        transition={{ duration: 8, ease: "easeInOut" }}
        onAnimationComplete={onComplete}
      >
        <div className="relative">
          {/* Jeep body */}
          <div className="w-32 h-20 bg-gradient-to-br from-jax-red to-jax-dark rounded-lg shadow-2xl relative">
            {/* Windshield */}
            <div className="absolute top-2 left-4 w-16 h-10 bg-cyan-200 rounded-t-lg opacity-70" />

            {/* Eyes/Headlights */}
            <div className="absolute top-14 left-4 flex gap-2">
              <motion.div
                className="w-6 h-6 bg-white rounded-full border-2 border-gray-800 flex items-center justify-center"
                animate={{ scaleY: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <div className="w-3 h-3 bg-black rounded-full" />
              </motion.div>
              <motion.div
                className="w-6 h-6 bg-white rounded-full border-2 border-gray-800 flex items-center justify-center"
                animate={{ scaleY: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <div className="w-3 h-3 bg-black rounded-full" />
              </motion.div>
            </div>
          </div>

          {/* Wheels */}
          <div className="absolute -bottom-4 left-2 flex justify-between w-28 gap-12">
            <motion.div
              className="w-10 h-10 bg-gray-800 rounded-full border-4 border-gray-600"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-full h-full rounded-full border-2 border-gray-500" />
            </motion.div>
            <motion.div
              className="w-10 h-10 bg-gray-800 rounded-full border-4 border-gray-600"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-full h-full rounded-full border-2 border-gray-500" />
            </motion.div>
          </div>

          {/* Dust particles */}
          <motion.div className="absolute -bottom-2 -right-8 flex gap-2">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="w-3 h-3 bg-amber-600 rounded-full opacity-60"
                initial={{ opacity: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 0.8, 0],
                  x: [-20 - i * 10, -40 - i * 10],
                  y: [-5, -15],
                  scale: [0.5, 1.5, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* NINO - Blue Robot */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2"
        initial={{ x: -200 }}
        animate={{ x: window.innerWidth - 100 }}
        transition={{ duration: 8, ease: "easeIn" }}
      >
        <motion.div
          animate={{
            y: [0, -8, 0],
            rotate: [-2, 2, -2],
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
          }}
        >
          {/* Robot body */}
          <div className="relative">
            {/* Head */}
            <div className="w-16 h-20 bg-gradient-to-br from-nino-blue to-blue-700 rounded-2xl shadow-xl relative mx-auto">
              {/* Antenna */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-1 h-6 bg-nino-blue">
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
              </div>

              {/* Eyes */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 flex gap-2">
                <motion.div
                  className="w-5 h-5 bg-white rounded-full border-2 border-gray-800 flex items-center justify-center"
                  animate={{ scaleY: [1, 0.2, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  <div className="w-2 h-2 bg-black rounded-full" />
                </motion.div>
                <motion.div
                  className="w-5 h-5 bg-white rounded-full border-2 border-gray-800 flex items-center justify-center"
                  animate={{ scaleY: [1, 0.2, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  <div className="w-2 h-2 bg-black rounded-full" />
                </motion.div>
              </div>

              {/* Worried mouth */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-8 h-2 border-b-2 border-gray-800 rounded-b-full" />
            </div>

            {/* Arms */}
            <div className="absolute top-8 -left-4 w-4 h-12 bg-nino-blue rounded-full shadow-md" />
            <div className="absolute top-8 -right-4 w-4 h-12 bg-nino-blue rounded-full shadow-md" />

            {/* Tool bag */}
            <motion.div
              className="absolute -right-8 top-12"
              animate={{
                rotate: [-10, 10, -10],
                y: [-5, 5, -5],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
              }}
            >
              <div className="w-12 h-10 bg-gradient-to-br from-amber-700 to-amber-900 rounded-lg shadow-xl border-2 border-amber-800">
                <div className="w-full h-2 bg-amber-600 mt-1" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Duration timer */}
      <motion.div
        className="absolute top-4 left-4 bg-black/50 text-white px-4 py-2 rounded-full font-bold"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        8 sec Animation
      </motion.div>
    </div>
  );
}
