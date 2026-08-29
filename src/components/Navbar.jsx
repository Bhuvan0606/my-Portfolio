import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileDown, Zap, Mail, Phone } from 'lucide-react';
import Button from './ui/Button';
import { contactDetails } from '../data/socials';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Active section spy
      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const topOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#050816]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20 py-3'
          : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-tight text-white focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-accent-blue via-accent-cyan to-accent-amber flex items-center justify-center p-[1px] shadow-sm shadow-accent-blue/30 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#050816] rounded-[11px] flex items-center justify-center">
                <Zap className="w-4 h-4 text-accent-blue group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <span className="font-extrabold tracking-wider bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              <span className="hidden md:inline">BHUVANESHWAR SAI P</span>
              <span className="md:hidden">BHUVANESHWAR</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-4 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 rounded-full ${
                    isActive ? 'text-white' : 'text-text-secondary hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-white/10 border border-white/15 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-2 border-r border-white/10 pr-3">
              <a
                href={`mailto:${contactDetails.email}`}
                aria-label="Email"
                title={contactDetails.email}
                className="p-2 text-text-secondary hover:text-accent-blue transition-colors rounded-lg hover:bg-white/5"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${contactDetails.phone}`}
                aria-label="Phone"
                title={contactDetails.phone}
                className="p-2 text-text-secondary hover:text-accent-blue transition-colors rounded-lg hover:bg-white/5"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

            <Button
              href="/resume/resume.pdf"
              download="Bhuvaneshwar_Sai_P_Resume.pdf"
              variant="secondary"
              size="sm"
              icon={FileDown}
              className="border-accent-blue/30 hover:border-accent-blue/60 text-xs"
            >
              Resume
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Button
              href="/resume/resume.pdf"
              download="Bhuvaneshwar_Sai_P_Resume.pdf"
              variant="secondary"
              size="sm"
              icon={FileDown}
              className="text-xs px-2.5 py-1.5"
            >
              Resume
            </Button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden bg-[#070B19]/95 border-b border-white/10 backdrop-blur-2xl px-4 pt-4 pb-6 mt-3 shadow-2xl"
          >
            <div className="flex flex-col space-y-1 max-w-md mx-auto">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-accent-blue/15 text-accent-blue border border-accent-blue/30 font-semibold'
                        : 'text-text-secondary hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-accent-blue"></span>}
                  </a>
                );
              })}

              <div className="pt-4 mt-2 border-t border-white/10 flex items-center justify-between px-2">
                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-text-secondary hover:text-accent-blue"
                    title={contactDetails.email}
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                  <a
                    href={`tel:${contactDetails.phone}`}
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-text-secondary hover:text-accent-blue"
                    title={contactDetails.phone}
                  >
                    <Phone className="w-5 h-5" />
                  </a>
                </div>

                <Button
                  href="/resume/resume.pdf"
                  download="Bhuvaneshwar_Sai_P_Resume.pdf"
                  variant="primary"
                  size="md"
                  icon={FileDown}
                >
                  Download Resume
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
