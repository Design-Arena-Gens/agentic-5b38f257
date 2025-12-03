'use client';

import { motion } from 'framer-motion';

export default function StoryTimeline() {
  const moments = [
    {
      time: '0:00',
      title: 'Morning Breaks',
      description: 'The miniature valley awakens as warm sunlight filters through tiny trees',
      icon: '☀️',
      gradient: 'from-yellow-50 to-orange-50',
    },
    {
      time: '0:01',
      title: 'JAX Takes Off',
      description: 'The red jeep revs up and speeds down the winding dirt path',
      icon: '🚙',
      gradient: 'from-red-50 to-pink-50',
    },
    {
      time: '0:02',
      title: 'Dust Flies',
      description: 'Tiny dust particles spiral up as wheels grip the miniature terrain',
      icon: '💨',
      gradient: 'from-amber-50 to-yellow-50',
    },
    {
      time: '0:03',
      title: 'NINO Struggles',
      description: 'The little robot chases behind, tool bag swinging wildly',
      icon: '🤖',
      gradient: 'from-blue-50 to-cyan-50',
    },
    {
      time: '0:05',
      title: 'The Call',
      description: 'JAX shouts encouragement while maintaining his breakneck pace',
      icon: '💬',
      gradient: 'from-purple-50 to-pink-50',
    },
    {
      time: '0:06',
      title: 'The Plea',
      description: 'NINO calls out about the heavy bag, nearly tumbling over',
      icon: '😰',
      gradient: 'from-indigo-50 to-blue-50',
    },
    {
      time: '0:07',
      title: 'Chase Intensifies',
      description: 'Both friends push forward through the beautiful miniature landscape',
      icon: '⚡',
      gradient: 'from-green-50 to-emerald-50',
    },
    {
      time: '0:08',
      title: 'To Be Continued...',
      description: 'The adventure is just beginning in this vast miniature world',
      icon: '✨',
      gradient: 'from-rose-50 to-red-50',
    },
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-4 gradient-text font-[family-name:var(--font-fredoka)]">
            Scene Timeline
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
            Every second of this 8-second adventure, frame by frame
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-jax-red via-purple-400 to-nino-blue" />

          {/* Timeline items */}
          <div className="space-y-12">
            {moments.map((moment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Time badge */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="w-16 h-16 bg-white rounded-full shadow-pixar flex items-center justify-center border-4 border-purple-200"
                  >
                    <span className="text-sm font-bold text-gray-800">{moment.time}</span>
                  </motion.div>
                </div>

                {/* Content card */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12 pl-20 md:pl-0' : 'md:pl-12 pl-20 md:pr-0'}`}>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`bg-gradient-to-br ${moment.gradient} p-6 rounded-2xl shadow-lg`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-5xl">{moment.icon}</div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-800 mb-2 font-[family-name:var(--font-fredoka)]">
                          {moment.title}
                        </h3>
                        <p className="text-gray-700">{moment.description}</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Production Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl text-center shadow-md">
            <div className="text-4xl mb-3">🎬</div>
            <h4 className="font-bold text-lg mb-2">Duration</h4>
            <p className="text-2xl font-bold text-nino-blue">8 Seconds</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl text-center shadow-md">
            <div className="text-4xl mb-3">🎨</div>
            <h4 className="font-bold text-lg mb-2">Style</h4>
            <p className="text-xl font-bold text-purple-600">Pixar 3D</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl text-center shadow-md">
            <div className="text-4xl mb-3">📐</div>
            <h4 className="font-bold text-lg mb-2">Scale</h4>
            <p className="text-xl font-bold text-green-600">Miniature</p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl text-center shadow-md">
            <div className="text-4xl mb-3">💡</div>
            <h4 className="font-bold text-lg mb-2">Lighting</h4>
            <p className="text-xl font-bold text-orange-600">Morning Sun</p>
          </div>
        </motion.div>

        {/* Technical Specifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-3xl shadow-lg"
        >
          <h3 className="text-3xl font-bold text-center mb-8 font-[family-name:var(--font-fredoka)]">
            Technical Specifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span>🎥</span> Visual Quality
              </h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600">•</span>
                  <span>Ultra-detailed textures on all surfaces</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600">•</span>
                  <span>Cinematic depth of field effects</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600">•</span>
                  <span>Soft global illumination lighting</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600">•</span>
                  <span>High realism with Pixar charm</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span>🎬</span> Camera Work
              </h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600">•</span>
                  <span>Low angle tracking shot</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600">•</span>
                  <span>Following from left side perspective</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600">•</span>
                  <span>Focus on JAX's spinning wheels</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600">•</span>
                  <span>Gentle focus shift to NINO</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
