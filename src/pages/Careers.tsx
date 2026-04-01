import React from 'react';

const jobs = [
  { title: 'Senior Full Stack Developer', location: 'Bangalore / Remote', type: 'Full-time' },
  { title: 'AI Research Engineer', location: 'Bangalore', type: 'Full-time' },
  { title: 'Cloud Architect (AWS)', location: 'Remote', type: 'Contract' },
  { title: 'UI/UX Designer', location: 'Bangalore / Remote', type: 'Full-time' },
];

export default function Careers() {
  return (
    <div className="pt-32 pb-20 bg-slate-50 dark:bg-dark-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Join the Team</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            We're always looking for talented individuals to help us build the future of technology.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {jobs.map((job, i) => (
            <div key={i} className="bg-white dark:bg-dark-card p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-primary transition-colors">
              <div>
                <h3 className="text-2xl font-bold mb-2">{job.title}</h3>
                <div className="flex gap-4 text-slate-500 text-sm">
                  <span>{job.location}</span>
                  <span>•</span>
                  <span>{job.type}</span>
                </div>
              </div>
              <button className="px-6 py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary-dark transition">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
