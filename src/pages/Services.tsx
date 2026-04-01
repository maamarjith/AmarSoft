import React from 'react';
import ServicesGrid from '@/src/components/sections/ServicesGrid';

export default function Services() {
  return (
    <div className="pt-32 pb-20 bg-slate-50 dark:bg-dark-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            We provide end-to-end digital transformation services to help your business stay ahead in the competitive landscape.
          </p>
        </div>
        <ServicesGrid />
      </div>
    </div>
  );
}
