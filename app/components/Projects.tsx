'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

export default function Projects() {
  const projects = [
    {
      title: 'EcoTrack',
      description:
        'A mobile app for tracking carbon footprint and promoting sustainable living habits.',
      tags: ['React Native', 'Firebase', 'TypeScript'],
      color: 'from-green-500 to-emerald-600',
      gradient: 'bg-gradient-to-br from-green-500/20 to-emerald-600/20',
    },
    {
      title: 'FinanceHub',
      description:
        'Personal finance management platform with real-time analytics and budgeting tools.',
      tags: ['Next.js', 'Node.js', 'PostgreSQL'],
      color: 'from-blue-500 to-indigo-600',
      gradient: 'bg-gradient-to-br from-blue-500/20 to-indigo-600/20',
    },
    {
      title: 'FitnessPro',
      description:
        'Comprehensive fitness tracking app with workout plans and nutrition tracking.',
      tags: ['React Native', 'Redux', 'REST API'],
      color: 'from-orange-500 to-red-600',
      gradient: 'bg-gradient-to-br from-orange-500/20 to-red-600/20',
    },
    {
      title: 'ShopEase',
      description:
        'E-commerce platform with seamless checkout experience and inventory management.',
      tags: ['React', 'Stripe', 'MongoDB'],
      color: 'from-purple-500 to-pink-600',
      gradient: 'bg-gradient-to-br from-purple-500/20 to-pink-600/20',
    },
    {
      title: 'ChatConnect',
      description:
        'Real-time messaging application with video calls and file sharing capabilities.',
      tags: ['React Native', 'WebRTC', 'Socket.io'],
      color: 'from-cyan-500 to-blue-600',
      gradient: 'bg-gradient-to-br from-cyan-500/20 to-blue-600/20',
    },
    {
      title: 'TravelMate',
      description:
        'Travel planning app with itinerary management and local recommendations.',
      tags: ['Next.js', 'Maps API', 'Tailwind'],
      color: 'from-yellow-500 to-orange-600',
      gradient: 'bg-gradient-to-br from-yellow-500/20 to-orange-600/20',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Showcasing our passion for creating exceptional digital experiences
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl overflow-hidden hover:border-blue-500 transition-all duration-300 group"
            >
              <div className={`h-48 ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                <motion.div
                  className={`text-6xl font-bold bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  {project.title.charAt(0)}
                </motion.div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <button className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors">
                    <ExternalLink size={18} />
                    <span>View</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-400 hover:text-gray-300 transition-colors">
                    <Github size={18} />
                    <span>Code</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}



