import React from 'react';
import { motion } from 'framer-motion';
import { techStack } from '@/src/lib/data';

export default function TechStack() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-dark-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Technology Stack</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            We use the most reliable and modern technologies to ensure your product is built for scale and performance.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="px-6 py-4 bg-white dark:bg-dark-card rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center min-w-[140px]"
            >
              <span className="text-lg font-bold text-slate-800 dark:text-white">{tech.name}</span>
              <span className="text-xs text-slate-400 mt-1">{tech.category}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
