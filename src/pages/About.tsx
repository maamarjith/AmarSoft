import React from 'react';

export default function About() {
  return (
    <div className="pt-32 pb-20 bg-slate-50 dark:bg-dark-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-5xl font-bold mb-6">About AmarSoft</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              Founded in 2014, AmarSoft has grown from a small team of passionate developers to a global technology partner. We believe in the power of digital intelligence to transform businesses and improve lives.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              Our mission is to engineer excellence for the modern enterprise, delivering scalable, secure, and future-ready digital solutions that drive real business value.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-3xl font-bold text-primary mb-1">12+</h3>
                <p className="text-sm font-medium text-slate-500 uppercase">Years of Innovation</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-primary mb-1">200+</h3>
                <p className="text-sm font-medium text-slate-500 uppercase">Global Clients</p>
              </div>
            </div>
          </div>
          <div className="bg-tech-gradient rounded-3xl aspect-square shadow-2xl"></div>
        </div>
      </div>
    </div>
  );
}
