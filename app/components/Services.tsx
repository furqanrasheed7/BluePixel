'use client';

import { motion } from 'framer-motion';
import { Smartphone, Globe, Palette, Zap, Shield, Headphones } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description:
        'Native-like mobile applications using React Native for iOS and Android platforms.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Globe,
      title: 'Web Application',
      description:
        'Modern, responsive web applications built with cutting-edge technologies like React and Next.js.',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description:
        'Beautiful, intuitive interfaces that provide exceptional user experiences across all devices.',
      color: 'from-blue-600 to-indigo-600',
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description:
        'Lightning-fast applications optimized for speed, efficiency, and smooth user interactions.',
      color: 'from-indigo-600 to-blue-500',
    },
    {
      icon: Shield,
      title: 'Secure Solutions',
      description:
        'Enterprise-grade security implementations to protect your data and user information.',
      color: 'from-blue-500 to-sky-500',
    },
    {
      icon: Headphones,
      title: 'Support & Maintenance',
      description:
        '24/7 support and regular updates to keep your applications running flawlessly.',
      color: 'from-sky-500 to-cyan-500',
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Our Services</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive solutions tailored to bring your digital vision to reality
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass rounded-2xl p-6 hover:border-blue-500 transition-all duration-300 glow-hover cursor-pointer"
            >
              <div
                className={`w-14 h-14 rounded-lg bg-gradient-to-r ${service.color} flex items-center justify-center mb-4`}
              >
                <service.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}



