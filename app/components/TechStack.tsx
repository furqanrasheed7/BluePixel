'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function TechStack() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const technologies = [
    { name: 'React Native', level: 95, color: '#61DAFB', category: 'Mobile' },
    { name: 'TypeScript', level: 90, color: '#3178C6', category: 'Language' },
    { name: 'Next.js', level: 92, color: '#FFFFFF', category: 'Web' },
    { name: 'React', level: 95, color: '#61DAFB', category: 'Web' },
    { name: 'Node.js', level: 88, color: '#339933', category: 'Backend' },
    { name: 'Firebase', level: 85, color: '#FFCA28', category: 'Backend' },
    { name: 'MongoDB', level: 82, color: '#47A248', category: 'Database' },
    { name: 'GraphQL', level: 80, color: '#E10098', category: 'API' },
    { name: 'Tailwind CSS', level: 93, color: '#06B6D4', category: 'Styling' },
    { name: 'Redux', level: 87, color: '#764ABC', category: 'State' },
    { name: 'Git', level: 90, color: '#F05032', category: 'Tools' },
    { name: 'Docker', level: 78, color: '#2496ED', category: 'DevOps' },
  ];

  // Calculate position for circular layout
  const getPosition = (index: number, total: number, radius: number) => {
    const angle = (index * 2 * Math.PI) / total;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    return { x, y };
  };

  return (
    <section id="tech" className="py-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Tech Stack Universe</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Hover over the orbiting technologies to see our expertise level
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
          {/* Circular Tech Visualization */}
          <div className="relative w-full max-w-2xl aspect-square">
            {/* Center core */}
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center z-10"
              animate={{
                scale: [1, 1.1, 1],
                boxShadow: [
                  '0 0 20px rgba(59, 130, 246, 0.5)',
                  '0 0 40px rgba(59, 130, 246, 0.8)',
                  '0 0 20px rgba(59, 130, 246, 0.5)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="text-white font-bold text-xl text-center">
                BluePixel
                <br />
                <span className="text-xs">Core</span>
              </span>
            </motion.div>

            {/* Orbit rings */}
            {[1, 2, 3].map((ring) => (
              <motion.div
                key={ring}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-500/20"
                style={{
                  width: `${ring * 33}%`,
                  height: `${ring * 33}%`,
                }}
                animate={{ rotate: ring % 2 === 0 ? 360 : -360 }}
                transition={{
                  duration: 30 + ring * 10,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            ))}

            {/* Technology nodes */}
            {mounted && technologies.map((tech, index) => {
              const position = getPosition(index, technologies.length, 200);
              return (
                <motion.div
                  key={tech.name}
                  className="absolute top-1/2 left-1/2 cursor-pointer"
                  style={{
                    x: position.x,
                    y: position.y,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.3, zIndex: 50 }}
                  onHoverStart={() => setHoveredTech(tech.name)}
                  onHoverEnd={() => setHoveredTech(null)}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-xs text-center shadow-lg"
                    style={{
                      backgroundColor: tech.color,
                      color: tech.color === '#FFFFFF' ? '#000000' : '#FFFFFF',
                      boxShadow: `0 0 20px ${tech.color}80`,
                    }}
                  >
                    {tech.name.split(' ')[0]}
                  </div>

                  {/* Tooltip */}
                  {hoveredTech === tech.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 glass rounded-lg p-3 whitespace-nowrap"
                    >
                      <p className="text-white font-semibold">{tech.name}</p>
                      <p className="text-blue-400 text-sm">{tech.category}</p>
                      <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
                        <motion.div
                          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${tech.level}%` }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                      <p className="text-gray-400 text-xs mt-1">
                        Expertise: {tech.level}%
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Stats sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass rounded-2xl p-6 min-w-[280px]">
              <h3 className="text-3xl font-bold gradient-text mb-2">50+</h3>
              <p className="text-gray-400">Projects Completed</p>
            </div>
            <div className="glass rounded-2xl p-6">
              <h3 className="text-3xl font-bold gradient-text mb-2">30+</h3>
              <p className="text-gray-400">Happy Clients</p>
            </div>
            <div className="glass rounded-2xl p-6">
              <h3 className="text-3xl font-bold gradient-text mb-2">5+</h3>
              <p className="text-gray-400">Years Experience</p>
            </div>
            <div className="glass rounded-2xl p-6">
              <h3 className="text-3xl font-bold gradient-text mb-2">99%</h3>
              <p className="text-gray-400">Client Satisfaction</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

