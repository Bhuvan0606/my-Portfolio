import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  FileDown, 
  Zap, 
  Cpu, 
  Wrench, 
  Activity, 
  Gauge, 
  BatteryCharging, 
  CircuitBoard, 
  Car, 
  Settings,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import Button from './ui/Button';
import SocialIcon from './ui/SocialIcon';
import { contactDetails, socials } from '../data/socials';

export const Hero = () => {
  const titles = [
    "Electrical & Electronics Engineering Student",
    "Electrical Engineering Fresher",
    "Electronics & Industrial Maintenance",
    "Automotive Electronics"
  ];

  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(90);

  // Typing animation
  useEffect(() => {
    const currentTitle = titles[currentTitleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentTitle.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentTitle.length) {
          setTypingSpeed(2200); // Pause on completed phrase
          setIsDeleting(true);
        } else {
          setTypingSpeed(60);
        }
      } else {
        setDisplayText(currentTitle.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
          setTypingSpeed(300);
        } else {
          setTypingSpeed(35);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentTitleIndex, typingSpeed]);

  const backgroundStats = [
    { label: "B.Tech (EEE)", value: "3rd Year", sub: "Krishna University" },
    { label: "Diploma (EEE)", value: "8.42 CGPA", sub: "Sanjay Gandhi Poly." },
    { label: "Industrial Trainee", value: "BOSCH", sub: "Automotive Electronics" },
    { label: "Internship", value: "KPTCL", sub: "Power Transmission" }
  ];

  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      
      {/* Ambient background lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-accent-blue/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-accent-cyan/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-accent-amber/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      
      {/* Circuit grid overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none -z-10 opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Main Personal Information */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-emerald-400 mb-6 shadow-glass backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Entry-Level Opportunities & Internships</span>
            </motion.div>

            {/* Greeting & Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight"
            >
              Hi, I’m <span className="bg-gradient-to-r from-accent-blue via-cyan-300 to-accent-amber bg-clip-text text-transparent">BHUVANESHWAR SAI P</span>.
            </motion.h1>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-3 text-xl sm:text-2xl md:text-3xl font-semibold text-slate-200"
            >
              Electrical & Electronics Engineering Student
            </motion.div>

            {/* Animated Rotating Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 flex items-center gap-2 font-mono text-sm sm:text-lg text-accent-blue bg-accent-blue/10 border border-accent-blue/25 px-3.5 py-1.5 rounded-lg w-fit max-w-full"
            >
              <Zap className="w-4 h-4 text-accent-amber animate-pulse shrink-0" />
              <span className="truncate">{displayText}</span>
              <span className="w-2 h-4 bg-accent-blue inline-block animate-pulse shrink-0"></span>
            </motion.div>

            {/* Hero Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl"
            >
              B.Tech Electrical and Electronics Engineering student with diploma-level technical education and industrial exposure in maintenance and automotive electronics. Interested in entry-level opportunities in Electrical Engineering, Electronics, Industrial Maintenance, and Automotive Electronics.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              <Button
                href="#contact"
                variant="primary"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
                className="w-full sm:w-auto"
              >
                Contact Me
              </Button>

              <Button
                href="/resume/resume.pdf"
                download="Bhuvaneshwar_Sai_P_Resume.pdf"
                variant="secondary"
                size="lg"
                icon={FileDown}
                className="w-full sm:w-auto"
              >
                Download Resume
              </Button>
            </motion.div>

            {/* Contact Channels */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-8 flex flex-wrap items-center gap-3 text-xs text-text-secondary font-mono"
            >
              <span className="uppercase tracking-wider text-text-muted">Direct:</span>
              <a
                href={`mailto:${contactDetails.email}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-accent-blue/40 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-accent-blue" />
                <span>{contactDetails.email}</span>
              </a>
              <a
                href={`tel:${contactDetails.phone}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-accent-blue/40 text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-accent-amber" />
                <span>{contactDetails.phone}</span>
              </a>
            </motion.div>

          </div>

          {/* RIGHT COLUMN: Electrical & Electronics Engineering Interactive Visual */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[460px] aspect-square flex items-center justify-center"
            >
              
              {/* Outer Glowing Orbital Rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-accent-blue/20"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-6 rounded-full border border-accent-amber/20 border-t-accent-amber/60"
              />
              <div className="absolute inset-16 rounded-full border border-white/10 bg-bg-card backdrop-blur-2xl shadow-2xl" />

              {/* Central Power / Circuit Core */}
              <div className="relative z-10 w-32 h-32 rounded-3xl bg-gradient-to-tr from-accent-blue/30 via-accent-cyan/40 to-accent-amber/30 p-[1px] shadow-neon-blue flex items-center justify-center">
                <div className="w-full h-full bg-[#070B19] rounded-[23px] flex flex-col items-center justify-center p-4 border border-white/10">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-accent-blue to-accent-amber flex items-center justify-center shadow-lg shadow-accent-blue/40 mb-2">
                    <Zap className="w-6 h-6 text-white animate-pulse" />
                  </div>
                  <span className="text-[11px] font-mono font-bold tracking-wider text-white">EEE CORE</span>
                  <span className="text-[9px] font-mono text-accent-cyan">CIRCUITS & SYSTEMS</span>
                </div>
              </div>

              {/* Orbital Satellite Card 1: Electrical & Electronics (Top Left) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-2 left-2 z-20 bg-bg-secondary/90 border border-accent-blue/30 rounded-xl p-3 shadow-glass backdrop-blur-xl flex items-center gap-2.5"
              >
                <div className="p-1.5 rounded-lg bg-accent-blue/15 text-accent-blue">
                  <CircuitBoard className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Electrical & Electronics</div>
                  <div className="text-[10px] font-mono text-text-muted">Circuits & Concepts</div>
                </div>
              </motion.div>

              {/* Orbital Satellite Card 2: Electrical Machines (Top Right) */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-8 -right-4 z-20 bg-bg-secondary/90 border border-accent-amber/30 rounded-xl p-3 shadow-glass backdrop-blur-xl flex items-center gap-2.5"
              >
                <div className="p-1.5 rounded-lg bg-accent-amber/15 text-accent-amber">
                  <Settings className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Electrical Machines</div>
                  <div className="text-[10px] font-mono text-text-muted">Operating Principles</div>
                </div>
              </motion.div>

              {/* Orbital Satellite Card 3: Industrial Maintenance (Bottom Left) */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-6 -left-4 z-20 bg-bg-secondary/90 border border-cyan-500/30 rounded-xl p-3 shadow-glass backdrop-blur-xl flex items-center gap-2.5"
              >
                <div className="p-1.5 rounded-lg bg-cyan-500/15 text-accent-cyan">
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Industrial Maintenance</div>
                  <div className="text-[10px] font-mono text-text-muted">Procedures & Safety</div>
                </div>
              </motion.div>

              {/* Orbital Satellite Card 4: Automotive Electronics (Bottom Right) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute -bottom-2 right-4 z-20 bg-bg-secondary/90 border border-white/20 rounded-xl p-3 shadow-glass backdrop-blur-xl flex items-center gap-2.5"
              >
                <div className="p-1.5 rounded-lg bg-white/10 text-white">
                  <Car className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Automotive Electronics</div>
                  <div className="text-[10px] font-mono text-text-muted">Manufacturing Exposure</div>
                </div>
              </motion.div>

              {/* Background Circuit Connecting Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" viewBox="0 0 400 400">
                <line x1="200" y1="200" x2="80" y2="60" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="200" y1="200" x2="330" y2="90" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="200" y1="200" x2="70" y2="330" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="200" y1="200" x2="310" y2="340" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="80" cy="60" r="4" fill="#38bdf8" />
                <circle cx="330" cy="90" r="4" fill="#f59e0b" />
                <circle cx="70" cy="330" r="4" fill="#06b6d4" />
                <circle cx="310" cy="340" r="4" fill="#10b981" />
              </svg>

            </motion.div>
          </div>

        </div>

        {/* BACKGROUND STATS STRIP */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 sm:mt-20 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {backgroundStats.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/[0.02] hover:bg-white/[0.04] border border-white/10 hover:border-accent-blue/30 rounded-xl p-4 sm:p-5 transition-all duration-300"
            >
              <div className="text-xl sm:text-2xl font-extrabold text-white tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-accent-blue mt-1">
                {item.label}
              </div>
              <div className="text-[11px] text-text-muted mt-0.5 font-mono">
                {item.sub}
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
