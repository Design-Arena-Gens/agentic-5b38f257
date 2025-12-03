'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Characters() {
  const [activeCharacter, setActiveCharacter] = useState<'jax' | 'nino'>('jax');

  return (
    <section id="characters" className="py-20 px-4 bg-gradient-to-b from-[#FFF8F0] to-white">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-4 gradient-text font-[family-name:var(--font-fredoka)]">
            Meet the Characters
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Two unlikely friends on an extraordinary miniature adventure
          </p>
        </motion.div>

        {/* Character Selection */}
        <div className="flex justify-center gap-4 mb-12">
          <motion.button
            onClick={() => setActiveCharacter('jax')}
            className={`px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 ${
              activeCharacter === 'jax'
                ? 'bg-jax-red text-white shadow-pixar scale-110'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            whileHover={{ scale: activeCharacter === 'jax' ? 1.1 : 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🚙 JAX
          </motion.button>
          <motion.button
            onClick={() => setActiveCharacter('nino')}
            className={`px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 ${
              activeCharacter === 'nino'
                ? 'bg-nino-blue text-white shadow-pixar scale-110'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            whileHover={{ scale: activeCharacter === 'nino' ? 1.1 : 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🤖 NINO
          </motion.button>
        </div>

        {/* Character Details */}
        <motion.div
          key={activeCharacter}
          initial={{ opacity: 0, x: activeCharacter === 'jax' ? -50 : 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="pixar-card bg-white p-8 md:p-12 shadow-pixar"
        >
          {activeCharacter === 'jax' ? <JaxProfile /> : <NinoProfile />}
        </motion.div>

        {/* Comparison Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* JAX Card */}
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-gradient-to-br from-red-50 to-red-100 rounded-3xl p-8 shadow-lg"
          >
            <div className="text-6xl mb-4 text-center">🚙</div>
            <h3 className="text-2xl font-bold text-jax-red mb-4 text-center">JAX</h3>
            <div className="space-y-3">
              <StatBar label="Speed" value={95} color="bg-jax-red" />
              <StatBar label="Confidence" value={90} color="bg-jax-red" />
              <StatBar label="Leadership" value={85} color="bg-jax-red" />
              <StatBar label="Patience" value={40} color="bg-jax-red" />
            </div>
          </motion.div>

          {/* NINO Card */}
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 shadow-lg"
          >
            <div className="text-6xl mb-4 text-center">🤖</div>
            <h3 className="text-2xl font-bold text-nino-blue mb-4 text-center">NINO</h3>
            <div className="space-y-3">
              <StatBar label="Technical Skills" value={95} color="bg-nino-blue" />
              <StatBar label="Determination" value={88} color="bg-nino-blue" />
              <StatBar label="Problem Solving" value={92} color="bg-nino-blue" />
              <StatBar label="Physical Strength" value={45} color="bg-nino-blue" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function JaxProfile() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      {/* Character Visual */}
      <div className="relative">
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-9xl text-center"
        >
          🚙
        </motion.div>
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
            <span className="w-3 h-3 bg-jax-red rounded-full" />
            <span>Signature Red Color</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
            <span className="w-3 h-3 bg-gray-700 rounded-full" />
            <span>Mud-Splattered Bumper</span>
          </div>
        </div>
      </div>

      {/* Character Info */}
      <div>
        <h3 className="text-4xl font-bold text-jax-red mb-4 font-[family-name:var(--font-fredoka)]">
          JAX
        </h3>
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          A brave and confident miniature red jeep with animated eyes on his headlights.
          JAX is the speedster of the duo, always ready to race ahead and take on any
          challenge the valley throws their way.
        </p>

        <div className="space-y-4">
          <div>
            <h4 className="font-bold text-gray-800 mb-2">Personality Traits</h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-red-100 text-jax-red rounded-full text-sm font-semibold">
                Confident
              </span>
              <span className="px-3 py-1 bg-red-100 text-jax-red rounded-full text-sm font-semibold">
                Adventurous
              </span>
              <span className="px-3 py-1 bg-red-100 text-jax-red rounded-full text-sm font-semibold">
                Impatient
              </span>
              <span className="px-3 py-1 bg-red-100 text-jax-red rounded-full text-sm font-semibold">
                Leader
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-2">Special Features</h4>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-jax-red">•</span>
                <span>Expressive animated eyes that show his bold personality</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-jax-red">•</span>
                <span>Ultra-detailed mud textures on bumper from previous adventures</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-jax-red">•</span>
                <span>High-speed wheels perfect for dirt road racing</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-2">Signature Quote</h4>
            <p className="text-jax-red italic font-semibold">
              "Come on, Nino! If you're slow, we won't make it!"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NinoProfile() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      {/* Character Visual */}
      <div className="relative">
        <motion.div
          animate={{
            y: [0, -8, 0],
            rotate: [-3, 3, -3],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-9xl text-center"
        >
          🤖
        </motion.div>
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
            <span className="w-3 h-3 bg-nino-blue rounded-full" />
            <span>Signature Blue Color</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
            <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            <span>Blinking Antenna Light</span>
          </div>
        </div>
      </div>

      {/* Character Info */}
      <div>
        <h3 className="text-4xl font-bold text-nino-blue mb-4 font-[family-name:var(--font-fredoka)]">
          NINO
        </h3>
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          A dedicated mini blue robot with a short antenna and small hands. Despite appearing
          nervous, NINO's determination and technical expertise make him an invaluable companion.
          He carries the team's essential tool bag, even when it's almost too heavy.
        </p>

        <div className="space-y-4">
          <div>
            <h4 className="font-bold text-gray-800 mb-2">Personality Traits</h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-blue-100 text-nino-blue rounded-full text-sm font-semibold">
                Nervous
              </span>
              <span className="px-3 py-1 bg-blue-100 text-nino-blue rounded-full text-sm font-semibold">
                Determined
              </span>
              <span className="px-3 py-1 bg-blue-100 text-nino-blue rounded-full text-sm font-semibold">
                Technical
              </span>
              <span className="px-3 py-1 bg-blue-100 text-nino-blue rounded-full text-sm font-semibold">
                Loyal
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-2">Special Features</h4>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-nino-blue">•</span>
                <span>Short antenna with blinking red signal light</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-nino-blue">•</span>
                <span>Expressive worried eyes that show his caring nature</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-nino-blue">•</span>
                <span>Carries a miniature tool bag filled with essential equipment</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-2">Signature Quote</h4>
            <p className="text-nino-blue italic font-semibold">
              "Wait! This bag is too heavy!"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-sm font-semibold text-gray-700">{label}</span>
        <span className="text-sm font-bold text-gray-900">{value}%</span>
      </div>
      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className={`h-full ${color} rounded-full`}
        />
      </div>
    </div>
  );
}
