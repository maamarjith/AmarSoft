import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { services } from '@/src/lib/data';

interface ServicesGridProps {
  limit?: number;
}

export default function ServicesGrid({ limit }: ServicesGridProps) {
  const displayServices = limit ? services.slice(0, limit) : services;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {displayServices.map((service, index) => {
        // @ts-ignore
        const IconComponent = Icons[service.icon];
        
        return (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white dark:bg-dark-card p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-800 group"
          >
            <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              {IconComponent && <IconComponent size={28} />}
            </div>
            <h3 className="text-xl font-bold mb-3">{service.title}</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              {service.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {service.tech.map((t) => (
                <span key={t} className="text-xs font-semibold px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-slate-500">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
