import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, CheckCircle } from 'lucide-react';
import SectionTitle from './ui/SectionTitle';
import GlassCard from './ui/GlassCard';
import SlideUp from './animations/SlideUp';
import { educationData } from '../data/education';

export const Education = () => {
  return (
    <section id="education" className="py-24 relative bg-bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle
          number="02"
          label="EDUCATION"
          title="Academic Background"
          subtitle="Formal technical foundation in Electrical and Electronics Engineering and secondary education."
        />

        <div className="max-w-4xl mx-auto space-y-6">
          {educationData.map((item, idx) => (
            <SlideUp key={item.id} delay={idx * 0.12}>
              <GlassCard hover={true} glow="blue" className="p-6 sm:p-7 border-white/10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-accent-blue/10 border border-accent-blue/30 text-accent-blue flex items-center justify-center shrink-0 mt-0.5">
                      <GraduationCap className="w-6 h-6" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-accent-blue/10 border border-accent-blue/30 text-accent-blue font-semibold">
                          {item.degree}
                        </span>
                        {item.status && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                            {item.status}
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-white mt-1.5">
                        {item.field}
                      </h3>

                      <div className="text-sm font-medium text-slate-300 mt-0.5">
                        {item.institution}
                      </div>

                      {item.details && (
                        <div className="text-xs font-mono text-accent-cyan mt-1">
                          {item.details}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Score / Grade Pill if available */}
                  {item.score && (
                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center pt-3 sm:pt-0 border-t sm:border-t-0 border-white/10">
                      <span className="text-xs font-mono text-text-muted">
                        {item.scoreType}
                      </span>
                      <div className="text-lg sm:text-xl font-bold text-white bg-white/5 sm:bg-transparent px-3 py-1 sm:p-0 rounded-lg border sm:border-0 border-white/10">
                        {item.score}
                      </div>
                    </div>
                  )}

                </div>
              </GlassCard>
            </SlideUp>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;
