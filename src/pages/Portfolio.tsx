import React from 'react';

const projects = [
  { title: 'FinTech Dashboard', category: 'Web App', image: 'https://picsum.photos/seed/fintech/800/600' },
  { title: 'HealthTrack AI', category: 'Mobile App', image: 'https://picsum.photos/seed/health/800/600' },
  { title: 'E-Commerce Engine', category: 'Cloud Solution', image: 'https://picsum.photos/seed/ecommerce/800/600' },
  { title: 'Logistics Optimizer', category: 'AI Automation', image: 'https://picsum.photos/seed/logistics/800/600' },
  { title: 'Secure Vault', category: 'Cyber Security', image: 'https://picsum.photos/seed/security/800/600' },
  { title: 'Smart City IoT', category: 'IoT Platform', image: 'https://picsum.photos/seed/iot/800/600' },
];

export default function Portfolio() {
  return (
    <div className="pt-32 pb-20 bg-slate-50 dark:bg-dark-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Our Portfolio</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Explore our diverse range of successful projects delivered to clients worldwide.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div key={i} className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                <span className="text-accent-cyan text-sm font-bold uppercase tracking-widest mb-2">{project.category}</span>
                <h3 className="text-white text-2xl font-bold">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
