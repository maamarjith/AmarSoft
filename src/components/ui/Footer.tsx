import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="p-2 bg-primary rounded-lg">
                <Cpu className="text-accent-cyan" size={24} />
              </div>
              <span className="text-2xl font-bold">AmarSoft</span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Engineering excellence for the modern enterprise. We transform ideas into powerful, scalable digital products.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary transition-colors">
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Company</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-slate-400 hover:text-accent-cyan transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-accent-cyan transition-colors">Services</Link></li>
              <li><Link to="/portfolio" className="text-slate-400 hover:text-accent-cyan transition-colors">Portfolio</Link></li>
              <li><Link to="/careers" className="text-slate-400 hover:text-accent-cyan transition-colors">Careers</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Services</h3>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-slate-400 hover:text-accent-cyan transition-colors">Custom Software</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-accent-cyan transition-colors">Cloud & DevOps</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-accent-cyan transition-colors">AI & Automation</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-accent-cyan transition-colors">Cyber Security</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-accent-cyan shrink-0" size={20} />
                <span className="text-slate-400">Cyber City, Bangalore, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-accent-cyan shrink-0" size={20} />
                <span className="text-slate-400">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-accent-cyan shrink-0" size={20} />
                <span className="text-slate-400">hello@amarsoft.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} AmarSoft Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
