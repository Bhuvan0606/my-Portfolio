import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  CircuitBoard, 
  Settings, 
  Wrench, 
  Car, 
  CheckCircle2, 
  ShieldCheck, 
  Activity 
} from 'lucide-react';
import SectionTitle from './ui/SectionTitle';
import GlassCard from './ui/GlassCard';
import SlideUp from './animations/SlideUp';

export const About = () => {
  const technicalPillars = [
    {
      title: "Electrical & Electronics",
      icon: CircuitBoard,
      color: "text-accent-blue",
      bgColor: "bg-accent-blue/10",
      borderColor: "border-accent-blue/25",
      description: "Fundamentals of electrical and electronic systems, circuits, components, and basic electrical concepts."
    },
    {
      title: "Electrical Machines",
      icon: Settings,
      color: "text-accent-amber",
      bgColor: "bg-accent-amber/10",
      borderColor: "border-accent-amber/25",
      description: "Basic knowledge of electrical machines, operating principles, and practical electrical applications."
    },
    {
      title: "Industrial Maintenance",
      icon: Wrench,
      color: "text-accent-cyan",
      bgColor: "bg-accent-cyan/10",
      borderColor: "border-accent-cyan/25",
      description: "Exposure to industrial maintenance procedures, equipment handling, workplace safety, and maintenance activities."
    },
    {
      title: "Automotive Electronics",
      icon: Car,
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/25",
      description: "Industrial exposure to automotive electronics manufacturing and technical workplace practices."
    }
  ];

  return (
    <section id="about" className="py-24 relative bg-bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle
          number="01"
          label="ABOUT"
          title="About Me"
          subtitle="Engineering foundation in Electrical & Electronics with practical industrial maintenance and manufacturing exposure."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: Professional Introduction */}
          <div className="lg:col-span-6 space-y-6">
            <SlideUp>
              <GlassCard className="p-8 space-y-5 border-white/10">
                <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                  <Zap className="w-5 h-5 text-accent-blue" />
                  <span>Technical Background</span>
                </h3>

                <p className="text-text-secondary leading-relaxed text-base">
                  I am a B.Tech Electrical and Electronics Engineering student with a Diploma background and practical industrial exposure in maintenance and automotive electronics. I have developed foundational knowledge in electrical and electronics systems, electrical machines, power electronics, basic troubleshooting, equipment handling, and industrial maintenance practices. I am seeking entry-level opportunities where I can apply my technical knowledge, gain practical experience, and contribute to an engineering team.
                </p>

                <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Diploma & B.Tech EEE Foundation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Industrial Exposure (BOSCH & KPTCL)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Workplace Safety & Discipline</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Maintenance & Troubleshooting Basics</span>
                  </div>
                </div>
              </GlassCard>
            </SlideUp>
          </div>

          {/* RIGHT COLUMN: 4 Technical Focus Cards */}
          <div className="lg:col-span-6">
            <SlideUp delay={0.2}>
              <div className="bg-bg-card border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-glass">
                <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/10">
                  <div>
                    <h3 className="text-lg font-bold text-white">Technical Focus Areas</h3>
                    <p className="text-xs text-text-muted font-mono mt-0.5">Core Engineering & Industrial Domains</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/30 text-accent-blue text-xs font-mono">
                    4 Focus Areas
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {technicalPillars.map((pillar, idx) => {
                    const Icon = pillar.icon;
                    return (
                      <motion.div
                        key={idx}
                        whileHover={{ scale: 1.02, y: -2 }}
                        className={`p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border ${pillar.borderColor} transition-all duration-200 flex flex-col justify-between`}
                      >
                        <div>
                          <div className="flex items-center gap-3 mb-2.5">
                            <div className={`p-2 rounded-lg ${pillar.bgColor} ${pillar.color}`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <h4 className="text-sm font-semibold text-white">{pillar.title}</h4>
                          </div>
                          <p className="text-xs text-text-secondary leading-relaxed">
                            {pillar.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </SlideUp>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
