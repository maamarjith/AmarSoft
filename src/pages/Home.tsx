import React from 'react';
import Hero from '@/src/components/sections/Hero';
import ServicesGrid from '@/src/components/sections/ServicesGrid';
import TechStack from '@/src/components/sections/TechStack';
import Stats from '@/src/components/sections/Stats';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main>
      <Hero />
      
      <Stats />

      {/* Services Section */}
      <section className="py-24 bg-slate-50 dark:bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Core Expertise</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              We leverage cutting-edge technologies to build scalable, secure, and future-ready digital products.
            </p>
          </div>
          <ServicesGrid limit={6} />
        </div>
      </section>

      {/* Why AmarSoft */}
      <section className="py-24 bg-white dark:bg-dark-card">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-sm">Why Choose Us</span>
            <h2 className="text-4xl font-bold mt-4 mb-6">Innovative Solutions for Complex Challenges</h2>
            <div className="space-y-4">
              {[
                "Agile approach for faster time-to-market",
                "ISO certified security standards",
                "Dedicated post-launch support & maintenance",
                "Cost-effective global delivery model"
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle2 className="text-accent-cyan" />
                  <span className="text-lg text-slate-700 dark:text-slate-300">{item}</span>
                </div>
              ))}
            </div>
            <Link to="/about" className="mt-8 px-8 py-4 bg-primary text-white rounded-lg inline-flex items-center space-x-2 hover:bg-primary-dark transition">
              <span>Learn More About Us</span>
              <ArrowRight size={20} />
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-video bg-tech-gradient rounded-2xl shadow-2xl overflow-hidden flex items-center justify-center">
              <div className="text-white text-center p-8">
                <p className="text-2xl font-bold italic">"Empowering businesses through digital intelligence."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TechStack />

      {/* Newsletter Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Ahead of the Tech Curve</h2>
          <p className="mb-8 opacity-90">Join 5,000+ industry leaders receiving our monthly tech insights.</p>
          <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your work email" 
              className="flex-1 px-6 py-4 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent-cyan"
              required
            />
            <button className="px-8 py-4 bg-accent-cyan text-primary-dark font-bold rounded-lg hover:bg-white transition">
              Subscribe Now
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
