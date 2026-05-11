'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';

export const Hero: React.FC = () => {
  const handleScrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadCV = () => {
    const url = '/docs/LatestHarshitaResume.pdf';
    const a = document.createElement('a');
    a.href = url;
    a.download = 'LatestHarshitaResume.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-20 px-4 md:px-8 lg:px-16"
    >
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="order-2 md:order-1"
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold mb-6 font-heading"
            style={{ color: '#50378a' }}
          >
            Harshita
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-text-secondary mb-8 leading-relaxed"
          >
            Building systems that scale. Writing code that lasts.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button variant="primary" size="lg" onClick={handleScrollToProjects}>
              View Projects
            </Button>
            <Button variant="secondary" size="lg" onClick={handleDownloadCV}>
              Download CV
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-12 flex items-center gap-3"
          >
            <span className="text-3xl">🚀</span>
            <p className="text-text-secondary">
              Currently refining high-concurrency architectures
            </p>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="order-1 md:order-2 flex justify-center"
        >
          <div className="relative w-full max-w-md aspect-square">
            <Image
              src="/images/HarshitaAnime.png"
              alt="Harshita"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 32rem"
              className="rounded-2xl object-cover border-2 border-border-color"
            />

            {/* Status Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute bottom-8 left-4 hero-status-badge"
            >
              <p className="text-sm font-semibold text-primary mb-0">
                # Scalability
              </p>
              <p className="text-xs text-text-secondary mb-0">
                Building next-gen infrastructure
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
