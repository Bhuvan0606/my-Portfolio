import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Factory } from 'lucide-react';
import SectionTitle from './ui/SectionTitle';
import GlassCard from './ui/GlassCard';
import SlideUp from './animations/SlideUp';
import { experienceData } from '../data/experience';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle
          number="03"
          label="EXPERIENCE"
          title="Industrial Experience"
          subtitle="Hands-on exposure to automotive electronics manufacturing, maintenance practices, and industrial power operations."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical connecting line */}
          <div className="absolute left-4 sm:left-8 top-6 bottom-6 w-0.5 bg-gradient-to-b from-accent-blue via-accent-cyan to-transparent opacity-40" />

          <div className="space-y-12">
            {experienceData.map((item, idx) => (
              <SlideUp key={item.id} delay={idx * 0.15}>
                <div className="relative flex items-start gap-6 sm:gap-10">
                  
                  {/* Timeline Node Icon */}
                  <div className="relative z-10 flex-shrink-0 w-8 h-8 sm:w-16 sm:h-16 rounded-2xl bg-[#070B19] border-2 border-accent-blue flex items-center justify-center shadow-neon-blue mt-1">
                    <Factory className="w-4 h-4 sm:w-6 sm:h-6 text-accent-blue" />
                  </div>

                  {/* Experience Card */}
                  <div className="flex-1">
                    <GlassCard hover={true} glow="blue" className="p-6 sm:p-8 border-white/10">
                      
                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 mb-4 border-b border-white/10">
                        <div>
                          <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono bg-accent-blue/10 border border-accent-blue/30 text-accent-blue font-semibold mb-1.5">
                            {item.designation}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                            {item.organization}
                          </h3>
                          {item.department && (
                            <div className="text-sm font-medium text-slate-300 mt-0.5">
                              Department: <span className="text-accent-cyan">{item.department}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col sm:items-end text-xs font-mono text-text-muted gap-1">
                          <div className="flex items-center gap-1.5 text-accent-blue bg-white/5 px-3 py-1 rounded-full border border-white/10">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{item.dates}</span>
                          </div>
                        </div>
                      </div>

                      {/* Responsibilities / Experience Bullets */}
                      {item.bullets && item.bullets.length > 0 && (
                        <div className="space-y-2.5">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                            Key Activities & Learnings:
                          </h4>
                          <ul className="space-y-2 text-sm text-slate-300">
                            {item.bullets.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-2.5">
                                <CheckCircle2 className="w-4 h-4 text-accent-blue shrink-0 mt-0.5" />
                                <span className="leading-relaxed">{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                    </GlassCard>
                  </div>

                </div>
              </SlideUp>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
