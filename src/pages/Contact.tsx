import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-20 bg-slate-50 dark:bg-dark-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <div>
            <h1 className="text-5xl font-bold mb-6">Let's Build Something Great Together</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-12">
              Have a project in mind? Looking to scale your engineering team? Our experts are ready to help.
            </p>

            <div className="space-y-8">
              {[
                { icon: <Mail className="text-primary" />, title: "Email Us", detail: "hello@amarsoft.com" },
                { icon: <Phone className="text-primary" />, title: "Call Us", detail: "+91 98765 43210" },
                { icon: <MapPin className="text-primary" />, title: "Visit Us", detail: "Cyber City, Bangalore, India" }
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm">{item.icon}</div>
                  <div>
                    <h3 className="font-bold text-lg">{item.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white dark:bg-dark-card p-8 rounded-2xl shadow-xl">
            {submitted ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">✓</div>
                <h2 className="text-2xl font-bold mb-2">Message Sent!</h2>
                <p>Our team will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input type="text" required className="w-full px-4 py-3 rounded-lg border dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none transition" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <input type="email" required className="w-full px-4 py-3 rounded-lg border dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none transition" placeholder="john@company.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Service Interested In</label>
                  <select className="w-full px-4 py-3 rounded-lg border dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none transition">
                    <option>Custom Software Development</option>
                    <option>Web & Mobile Apps</option>
                    <option>Cloud & DevOps</option>
                    <option>AI Solutions</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea rows={4} required className="w-full px-4 py-3 rounded-lg border dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none transition" placeholder="Tell us about your project..."></textarea>
                </div>
                <button type="submit" className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary-dark transition flex items-center justify-center space-x-2">
                  <span>Send Proposal Request</span>
                  <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
