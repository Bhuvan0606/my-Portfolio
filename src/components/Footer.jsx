import React from 'react';
import { ArrowUp, Zap, Mail, Phone, MapPin } from 'lucide-react';
import { contactDetails } from '../data/socials';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-[#03050e] border-t border-white/10 pt-16 pb-12 overflow-hidden">
      
      {/* Subtle ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand & Personal Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-accent-blue via-cyan-400 to-accent-amber flex items-center justify-center p-[1px]">
                <div className="w-full h-full bg-[#050816] rounded-[11px] flex items-center justify-center">
                  <Zap className="w-4 h-4 text-accent-blue" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-wider text-white">BHUVANESHWAR SAI P</span>
            </div>

            <p className="text-sm font-semibold text-slate-300">
              Electrical & Electronics Engineering Student
            </p>

            <div className="space-y-1.5 text-xs text-text-secondary">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>{contactDetails.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-accent-blue shrink-0" />
                <a href={`mailto:${contactDetails.email}`} className="hover:text-white transition-colors">
                  {contactDetails.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-accent-amber shrink-0" />
                <a href={`tel:${contactDetails.phone}`} className="hover:text-white transition-colors">
                  +91 {contactDetails.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-xs">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-text-secondary hover:text-accent-blue transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to top */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-1">
                Domain
              </h4>
              <p className="text-xs text-text-muted font-mono leading-relaxed">
                Electrical • Electronics • Industrial Maintenance
              </p>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-6 md:mt-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent-blue/40 text-xs font-mono text-accent-blue hover:text-white transition-all cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted font-mono">
          <div>
            © {new Date().getFullYear()} BHUVANESHWAR SAI P. All rights reserved.
          </div>
          <div>
            Electrical & Electronics Engineering Portfolio
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
